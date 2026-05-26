import { useEditorStore } from '../store/editorStore';

const videoElements = new Map<string, HTMLVideoElement>();
const THUMB_W = 80;
const THUMB_H = 60;
const MAX_CONCURRENT = 3;
let activeExtractions = 0;
const queue: (() => void)[] = [];

function runQueue() {
  while (activeExtractions < MAX_CONCURRENT && queue.length > 0) {
    activeExtractions++;
    queue.shift()!();
  }
}

function getOrCreateVideo(mediaId: string, objectUrl: string): HTMLVideoElement {
  if (!videoElements.has(mediaId)) {
    const v = document.createElement('video');
    v.src = objectUrl;
    v.muted = true;
    v.preload = 'auto';
    v.style.display = 'none';
    document.body.appendChild(v);
    videoElements.set(mediaId, v);
  }
  return videoElements.get(mediaId)!;
}

function extractFrame(video: HTMLVideoElement, timestamp: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const onSeeked = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      try {
        const canvas = new OffscreenCanvas(THUMB_W, THUMB_H);
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(video, 0, 0, THUMB_W, THUMB_H);
        canvas.convertToBlob({ type: 'image/jpeg', quality: 0.7 }).then((blob) => {
          resolve(URL.createObjectURL(blob));
        });
      } catch (err) {
        reject(err);
      }
    };
    const onError = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      reject(new Error('video error'));
    };
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    video.currentTime = timestamp;
  });
}

export function scheduleFrameExtraction(
  clipId: string,
  mediaId: string,
  objectUrl: string,
  timestamps: number[],
) {
  const { clips, updateFrameCache } = useEditorStore.getState();
  const clip = clips[clipId];
  if (!clip) return;

  const video = getOrCreateVideo(mediaId, objectUrl);
  const toFetch = timestamps.filter((t) => !clip.frameCache.has(Math.round(t * 10)));

  for (const ts of toFetch) {
    const key = Math.round(ts * 10);
    const task = () => {
      extractFrame(video, ts)
        .then((url) => {
          updateFrameCache(clipId, key, url);
        })
        .catch(() => {})
        .finally(() => {
          activeExtractions--;
          runQueue();
        });
    };
    queue.push(task);
  }
  runQueue();
}

export function getTimestampsForClip(
  trimStart: number,
  trimEnd: number,
  pixelWidth: number,
): number[] {
  const count = Math.max(1, Math.floor(pixelWidth / THUMB_W));
  const duration = trimEnd - trimStart;
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    result.push(trimStart + (i / count) * duration);
  }
  return result;
}
