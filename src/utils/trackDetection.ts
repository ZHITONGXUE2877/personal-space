import { VideoClip } from '../types';

const TRACK_TOLERANCE = 40;

export function detectTracks(clips: VideoClip[]): VideoClip[][] {
  const sorted = [...clips].sort((a, b) => a.y - b.y);
  const tracks: VideoClip[][] = [];

  for (const clip of sorted) {
    const match = tracks.find((track) => Math.abs(clip.y - track[0].y) <= TRACK_TOLERANCE);
    if (match) {
      match.push(clip);
    } else {
      tracks.push([clip]);
    }
  }

  return tracks.map((track) => track.sort((a, b) => a.x - b.x));
}
