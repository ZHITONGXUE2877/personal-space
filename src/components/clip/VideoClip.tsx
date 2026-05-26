import { useCallback, useRef, useState } from 'react';
import { VideoClip as VideoClipType } from '../../types';
import { useEditorStore } from '../../store/editorStore';
import { useUIStore } from '../../store/uiStore';
import { FilmstripTrack } from './FilmstripTrack';
import { WaveformTrack } from './WaveformTrack';
import { formatDuration } from '../../utils/timeFormat';

const WAVEFORM_H = 40;
const MIN_WIDTH = 40;
const HANDLE_W = 8;

interface Props {
  clip: VideoClipType;
}

export function VideoClip({ clip }: Props) {
  const media = useEditorStore((s) => s.mediaFiles[clip.mediaId]);
  const updateClip = useEditorStore((s) => s.updateClip);
  const cutClip = useEditorStore((s) => s.cutClip);
  const selectClip = useEditorStore((s) => s.selectClip);
  const transform = useEditorStore((s) => s.transform);
  const activeTool = useUIStore((s) => s.activeTool);

  const [cutLineX, setCutLineX] = useState<number | null>(null);
  const dragRef = useRef({ startX: 0, startY: 0, origX: 0, origY: 0 });
  const resizeRef = useRef({ startX: 0, origW: 0, side: 'right' as 'left' | 'right' });

  const totalHeight = clip.height + WAVEFORM_H;
  const duration = clip.trimEnd - clip.trimStart;

  // drag to move
  const onClipPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTool === 'cut') return;
    if ((e.target as HTMLElement).dataset.handle) return;
    e.stopPropagation();
    selectClip(clip.id, e.shiftKey);

    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: clip.x,
      origY: clip.y,
    };

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - dragRef.current.startX) / transform.scale;
      const dy = (ev.clientY - dragRef.current.startY) / transform.scale;
      updateClip(clip.id, {
        x: dragRef.current.origX + dx,
        y: dragRef.current.origY + dy,
      });
    };
    const onUp = () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
  }, [activeTool, clip, selectClip, updateClip, transform.scale]);

  // cut tool click
  const onClipClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool !== 'cut') return;
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const relScreenX = e.clientX - rect.left;
    const relWorldX = relScreenX / transform.scale;
    cutClip(clip.id, clip.x + relWorldX);
  }, [activeTool, clip, cutClip, transform.scale]);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool !== 'cut') { setCutLineX(null); return; }
    const rect = e.currentTarget.getBoundingClientRect();
    setCutLineX(e.clientX - rect.left);
  }, [activeTool]);

  const onMouseLeave = useCallback(() => setCutLineX(null), []);

  // resize handle
  const onHandlePointerDown = useCallback((e: React.PointerEvent, side: 'left' | 'right') => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    resizeRef.current = { startX: e.clientX, origW: clip.width, side };

    const pxPerSec = clip.width / duration;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - resizeRef.current.startX) / transform.scale;
      if (side === 'right') {
        const newW = Math.max(MIN_WIDTH, resizeRef.current.origW + dx);
        const newTrimEnd = clip.trimStart + newW / pxPerSec;
        if (newTrimEnd <= (media?.durationSec ?? Infinity)) {
          updateClip(clip.id, { width: newW, trimEnd: newTrimEnd });
        }
      } else {
        const newW = Math.max(MIN_WIDTH, resizeRef.current.origW - dx);
        const newTrimStart = clip.trimEnd - newW / pxPerSec;
        if (newTrimStart >= 0) {
          updateClip(clip.id, { width: newW, x: clip.x + dx, trimStart: newTrimStart });
        }
      }
    };
    const onUp = (ev: PointerEvent) => {
      (ev.currentTarget as HTMLElement)?.removeEventListener('pointermove', onMove);
      (ev.currentTarget as HTMLElement)?.removeEventListener('pointerup', onUp);
    };
    (e.currentTarget as HTMLElement).addEventListener('pointermove', onMove);
    (e.currentTarget as HTMLElement).addEventListener('pointerup', onUp);
  }, [clip, duration, media, transform.scale, updateClip]);

  const cursor = activeTool === 'cut' ? 'crosshair' : activeTool === 'pan' ? 'inherit' : 'grab';

  return (
    <div
      style={{
        position: 'absolute',
        left: clip.x,
        top: clip.y,
        width: clip.width,
        height: totalHeight,
        display: 'flex',
        flexDirection: 'column',
        border: clip.isSelected ? '2px solid #60a5fa' : '2px solid #333',
        borderRadius: 4,
        overflow: 'hidden',
        cursor,
        boxSizing: 'border-box',
        userSelect: 'none',
        zIndex: clip.isSelected ? 100 : 1,
      }}
      onPointerDown={onClipPointerDown}
      onClick={onClipClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* filmstrip */}
      {media?.hasVideo && (
        <FilmstripTrack
          clipId={clip.id}
          mediaId={clip.mediaId}
          objectUrl={media.objectUrl}
          trimStart={clip.trimStart}
          trimEnd={clip.trimEnd}
          width={clip.width}
          height={clip.height}
        />
      )}
      {!media?.hasVideo && (
        <div style={{ flex: 1, background: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#888', fontSize: 12 }}>🎵 {media?.name ?? ''}</span>
        </div>
      )}

      {/* waveform */}
      <WaveformTrack
        waveformData={media?.waveformData ?? null}
        trimStart={clip.trimStart}
        trimEnd={clip.trimEnd}
        durationSec={media?.durationSec ?? 1}
        width={clip.width}
        height={WAVEFORM_H}
      />

      {/* label */}
      <div style={{
        position: 'absolute',
        top: 4, left: 8,
        color: '#fff',
        fontSize: 10,
        background: 'rgba(0,0,0,0.5)',
        padding: '1px 4px',
        borderRadius: 2,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        maxWidth: '80%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {media?.name ?? ''} · {formatDuration(duration)}
      </div>

      {/* cut line */}
      {cutLineX !== null && (
        <div style={{
          position: 'absolute',
          left: cutLineX,
          top: 0,
          bottom: 0,
          width: 2,
          background: '#ef4444',
          pointerEvents: 'none',
          zIndex: 300,
        }} />
      )}

      {/* left trim handle */}
      <div
        data-handle="left"
        onPointerDown={(e) => onHandlePointerDown(e, 'left')}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: HANDLE_W,
          height: '100%',
          cursor: 'ew-resize',
          background: 'rgba(96,165,250,0.4)',
          zIndex: 200,
        }}
      />

      {/* right trim handle */}
      <div
        data-handle="right"
        onPointerDown={(e) => onHandlePointerDown(e, 'right')}
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: HANDLE_W,
          height: '100%',
          cursor: 'ew-resize',
          background: 'rgba(96,165,250,0.4)',
          zIndex: 200,
        }}
      />
    </div>
  );
}
