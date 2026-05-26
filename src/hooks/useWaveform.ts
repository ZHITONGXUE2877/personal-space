export async function decodeWaveform(objectUrl: string): Promise<Float32Array | null> {
  try {
    const response = await fetch(objectUrl);
    const arrayBuffer = await response.arrayBuffer();
    const audioCtx = new OfflineAudioContext(1, 1, 44100);
    const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

    // merge all channels to mono
    const length = audioBuffer.length;
    const mono = new Float32Array(length);
    for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
      const data = audioBuffer.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        mono[i] += data[i] / audioBuffer.numberOfChannels;
      }
    }
    return mono;
  } catch {
    return null;
  }
}

export function buildWaveformPath(
  samples: Float32Array,
  trimStart: number,
  trimEnd: number,
  durationSec: number,
  svgWidth: number,
  svgHeight: number,
): string {
  const sampleRate = samples.length / durationSec;
  const startIdx = Math.floor(trimStart * sampleRate);
  const endIdx = Math.min(samples.length, Math.ceil(trimEnd * sampleRate));
  const buckets = Math.max(1, Math.floor(svgWidth));
  const samplesPerBucket = Math.max(1, Math.floor((endIdx - startIdx) / buckets));

  const midY = svgHeight / 2;
  const topPts: string[] = [];
  const botPts: string[] = [];

  for (let b = 0; b < buckets; b++) {
    const s = startIdx + b * samplesPerBucket;
    const e = Math.min(endIdx, s + samplesPerBucket);
    let peak = 0;
    for (let i = s; i < e; i++) {
      const abs = Math.abs(samples[i]);
      if (abs > peak) peak = abs;
    }
    const x = (b / buckets) * svgWidth;
    const dy = peak * midY * 0.95;
    topPts.push(`${x.toFixed(1)},${(midY - dy).toFixed(1)}`);
    botPts.push(`${x.toFixed(1)},${(midY + dy).toFixed(1)}`);
  }

  const top = topPts.join(' ');
  const bot = botPts.reverse().join(' ');
  return `M ${topPts[0]} L ${top} L ${bot} Z`;
}
