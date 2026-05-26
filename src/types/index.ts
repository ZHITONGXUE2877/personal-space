export type Tool = 'select' | 'cut' | 'pan';

export interface CanvasTransform {
  x: number;
  y: number;
  scale: number;
}

export interface MediaFile {
  id: string;
  name: string;
  objectUrl: string;
  durationSec: number;
  videoWidth: number;
  videoHeight: number;
  hasVideo: boolean;
  hasAudio: boolean;
  waveformData: Float32Array | null;
}

export interface VideoClip {
  id: string;
  mediaId: string;
  trimStart: number;
  trimEnd: number;
  x: number;
  y: number;
  width: number;
  height: number;
  isSelected: boolean;
  frameCache: Map<number, string>;
}
