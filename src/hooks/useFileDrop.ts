import { useCallback } from 'react';
import { MediaFile, VideoClip } from '../types';
import { useEditorStore } from '../store/editorStore';
import { useUIStore } from '../store/uiStore';
import { decodeWaveform } from './useWaveform';

function probeMedia(url: string): Promise<{ duration: number; w: number; h: number; hasVideo: boolean; hasAudio: boolean }> {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.src = url;
    video.onloadedmetadata = () => {
      resolve({
        duration: video.duration,
        w: video.videoWidth,
        h: video.videoHeight,
        hasVideo: video.videoWidth > 0,
        hasAudio: true,
      });
      video.src = '';
    };
    video.onerror = () => resolve({ duration: 0, w: 0, h: 0, hasVideo: false, hasAudio: false });
  });
}

export function useFileDrop(containerRef: React.RefObject<HTMLDivElement | null>) {
  const addMediaFile = useEditorStore((s) => s.addMediaFile);
  const addClip = useEditorStore((s) => s.addClip);
  const updateWaveform = useEditorStore((s) => s.updateWaveform);
  const setDragOver = useUIStore((s) => s.setDragOver);
  const getTransform = () => useEditorStore.getState().transform;

  const handleFiles = useCallback(async (files: FileList, dropX: number, dropY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const t = getTransform();

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('video/') && !file.type.startsWith('audio/')) continue;

      const objectUrl = URL.createObjectURL(file);
      const { duration, w, h, hasVideo, hasAudio } = await probeMedia(objectUrl);
      if (duration === 0) continue;

      const mediaId = crypto.randomUUID();
      const mediaFile: MediaFile = {
        id: mediaId,
        name: file.name,
        objectUrl,
        durationSec: duration,
        videoWidth: w,
        videoHeight: h,
        hasVideo,
        hasAudio,
        waveformData: null,
      };
      addMediaFile(mediaFile);

      // decode waveform in background
      decodeWaveform(objectUrl).then((data) => {
        if (data) updateWaveform(mediaId, data);
      });

      // calculate clip dimensions (world coords, base scale = 100px/sec)
      const PX_PER_SEC = 100;
      const clipW = duration * PX_PER_SEC;
      const clipH = hasVideo && w > 0 ? clipW * (h / w) : 60;

      // convert drop position to world coords
      const clientX = dropX - rect.left;
      const clientY = dropY - rect.top;
      const worldX = (clientX - t.x) / t.scale - clipW / 2;
      const worldY = (clientY - t.y) / t.scale - clipH / 2;

      const clip: VideoClip = {
        id: crypto.randomUUID(),
        mediaId,
        trimStart: 0,
        trimEnd: duration,
        x: worldX,
        y: worldY,
        width: clipW,
        height: clipH,
        isSelected: false,
        frameCache: new Map(),
      };
      addClip(clip);
    }
  }, [addMediaFile, addClip, updateWaveform, setDragOver, containerRef]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, [setDragOver]);

  const onDragLeave = useCallback(() => {
    setDragOver(false);
  }, [setDragOver]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files, e.clientX, e.clientY);
    }
  }, [setDragOver, handleFiles]);

  return { onDragOver, onDragLeave, onDrop };
}
