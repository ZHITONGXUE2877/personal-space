import { useMemo } from 'react';
import { buildWaveformPath } from '../../hooks/useWaveform';

interface Props {
  waveformData: Float32Array | null;
  trimStart: number;
  trimEnd: number;
  durationSec: number;
  width: number;
  height: number;
}

export function WaveformTrack({ waveformData, trimStart, trimEnd, durationSec, width, height }: Props) {
  const path = useMemo(() => {
    if (!waveformData) return '';
    return buildWaveformPath(waveformData, trimStart, trimEnd, durationSec, width, height);
  }, [waveformData, trimStart, trimEnd, durationSec, width, height]);

  return (
    <div style={{ width, height, background: '#1a1a2e', flexShrink: 0 }}>
      {waveformData ? (
        <svg width={width} height={height} style={{ display: 'block' }}>
          <path d={path} fill="#4ade80" opacity={0.8} />
        </svg>
      ) : (
        <div style={{ width: '100%', height: '100%', background: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#555', fontSize: 10 }}>加载音频...</span>
        </div>
      )}
    </div>
  );
}
