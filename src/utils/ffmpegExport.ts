import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { VideoClip, MediaFile } from '../types';
import { detectTracks } from './trackDetection';

let ffmpegInstance: FFmpeg | null = null;

async function getFFmpeg(onLog: (msg: string) => void): Promise<FFmpeg> {
  if (ffmpegInstance) return ffmpegInstance;
  const ffmpeg = new FFmpeg();
  ffmpeg.on('log', ({ message }) => onLog(message));
  await ffmpeg.load({
    coreURL: await toBlobURL('/ffmpeg-core.js', 'text/javascript'),
    wasmURL: await toBlobURL('/ffmpeg-core.wasm', 'application/wasm'),
  });
  ffmpegInstance = ffmpeg;
  return ffmpeg;
}

export interface ExportResult {
  trackIndex: number;
  url: string;
  filename: string;
}

export async function exportTracks(
  clips: VideoClip[],
  mediaFiles: Record<string, MediaFile>,
  onLog: (msg: string) => void,
  onProgress: (n: number) => void,
): Promise<ExportResult[]> {
  const tracks = detectTracks(clips);
  if (tracks.length === 0) return [];

  const ffmpeg = await getFFmpeg(onLog);
  ffmpeg.on('progress', ({ progress }) => onProgress(Math.round(progress * 100)));

  const results: ExportResult[] = [];

  for (let ti = 0; ti < tracks.length; ti++) {
    const track = tracks[ti];
    onLog(`处理轨道 ${ti + 1}/${tracks.length}...`);

    const concatLines: string[] = [];
    let segIdx = 0;

    for (let ci = 0; ci < track.length; ci++) {
      const clip = track[ci];
      const media = mediaFiles[clip.mediaId];
      if (!media) continue;

      // write source file
      const srcName = `src_${ti}_${ci}.mp4`;
      onLog(`写入 ${media.name}...`);
      await ffmpeg.writeFile(srcName, await fetchFile(media.objectUrl));

      // trim segment
      const segName = `seg_${ti}_${segIdx}.mp4`;
      onLog(`裁剪 ${clip.trimStart.toFixed(2)}s → ${clip.trimEnd.toFixed(2)}s`);
      await ffmpeg.exec([
        '-ss', String(clip.trimStart),
        '-to', String(clip.trimEnd),
        '-i', srcName,
        '-c', 'copy',
        segName,
      ]);
      concatLines.push(`file '${segName}'`);
      segIdx++;

      // gap to next clip
      if (ci < track.length - 1) {
        const nextClip = track[ci + 1];
        const pxPerSec = clip.width / (clip.trimEnd - clip.trimStart);
        const gapPx = nextClip.x - (clip.x + clip.width);
        const gapSec = gapPx / pxPerSec;

        if (gapSec > 0.05) {
          const gapName = `gap_${ti}_${segIdx}.mp4`;
          const w = media.videoWidth || 1280;
          const h = media.videoHeight || 720;
          onLog(`生成空白 ${gapSec.toFixed(2)}s`);
          await ffmpeg.exec([
            '-f', 'lavfi',
            '-i', `color=black:s=${w}x${h}:r=30`,
            '-f', 'lavfi',
            '-i', 'anullsrc=r=44100:cl=stereo',
            '-t', String(gapSec),
            '-shortest',
            gapName,
          ]);
          concatLines.push(`file '${gapName}'`);
          segIdx++;
        }
      }
    }

    // concat
    const concatContent = concatLines.join('\n');
    await ffmpeg.writeFile('concat.txt', concatContent);
    const outName = `track_${ti}.mp4`;
    onLog(`合并轨道 ${ti + 1}...`);
    await ffmpeg.exec([
      '-f', 'concat',
      '-safe', '0',
      '-i', 'concat.txt',
      '-c', 'copy',
      outName,
    ]);

    const data = await ffmpeg.readFile(outName);
    const blob = new Blob([(data as Uint8Array).buffer], { type: 'video/mp4' });
    const url = URL.createObjectURL(blob);

    results.push({ trackIndex: ti, url, filename: `track_${ti + 1}.mp4` });
    onLog(`轨道 ${ti + 1} 导出完成 ✓`);
  }

  return results;
}
