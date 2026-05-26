import { useEffect, useRef, useState } from 'react';
import { scheduleFrameExtraction, getTimestampsForClip } from '../../hooks/useFrameExtractor';
import { useEditorStore } from '../../store/editorStore';

const THUMB_W = 80;

interface Props {
  clipId: string;
  mediaId: string;
  objectUrl: string;
  trimStart: number;
  trimEnd: number;
  width: number;
  height: number;
}

export function FilmstripTrack({ clipId, mediaId, objectUrl, trimStart, trimEnd, width, height }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pixelWidth, setPixelWidth] = useState(width);
  const frameCache = useEditorStore((s) => s.clips[clipId]?.frameCache ?? new Map());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      setPixelWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const timestamps = getTimestampsForClip(trimStart, trimEnd, pixelWidth);
    scheduleFrameExtraction(clipId, mediaId, objectUrl, timestamps);
  }, [clipId, mediaId, objectUrl, trimStart, trimEnd, pixelWidth]);

  const frameCount = Math.max(1, Math.floor(pixelWidth / THUMB_W));
  const timestamps = getTimestampsForClip(trimStart, trimEnd, pixelWidth);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height,
        display: 'flex',
        overflow: 'hidden',
        background: '#0f0f23',
        flexShrink: 0,
      }}
    >
      {Array.from({ length: frameCount }).map((_, i) => {
        const ts = timestamps[i];
        const key = ts !== undefined ? Math.round(ts * 10) : -1;
        const url = frameCache.get(key);
        return (
          <div
            key={i}
            style={{
              flex: `0 0 ${THUMB_W}px`,
              height: '100%',
              overflow: 'hidden',
              borderRight: '1px solid #222',
              background: url ? 'transparent' : '#1a1a2e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {url ? (
              <img
                src={url}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                alt=""
              />
            ) : (
              <span style={{ color: '#333', fontSize: 8 }}>▶</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
