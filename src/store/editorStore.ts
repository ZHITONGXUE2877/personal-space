import { create } from 'zustand';
import { CanvasTransform, MediaFile, VideoClip } from '../types';

const undoStack: string[] = [];
const MAX_UNDO = 50;

function snapshot(clips: Record<string, VideoClip>) {
  const serializable: Record<string, Omit<VideoClip, 'frameCache'> & { frameCache: [] }> = {};
  for (const [id, clip] of Object.entries(clips)) {
    serializable[id] = { ...clip, frameCache: [] };
  }
  undoStack.push(JSON.stringify(serializable));
  if (undoStack.length > MAX_UNDO) undoStack.shift();
}

function deserializeClips(raw: string): Record<string, VideoClip> {
  const parsed = JSON.parse(raw) as Record<string, Omit<VideoClip, 'frameCache'>>;
  const result: Record<string, VideoClip> = {};
  for (const [id, clip] of Object.entries(parsed)) {
    result[id] = { ...clip, frameCache: new Map() };
  }
  return result;
}

interface EditorState {
  mediaFiles: Record<string, MediaFile>;
  clips: Record<string, VideoClip>;
  transform: CanvasTransform;
  selectedClipIds: Set<string>;

  addMediaFile: (file: MediaFile) => void;
  updateWaveform: (mediaId: string, data: Float32Array) => void;

  addClip: (clip: VideoClip) => void;
  updateClip: (id: string, patch: Partial<VideoClip>) => void;
  removeClip: (id: string) => void;
  removeSelectedClips: () => void;
  cutClip: (id: string, atWorldX: number) => void;
  updateFrameCache: (id: string, timestamp: number, url: string) => void;

  setTransform: (t: CanvasTransform) => void;
  selectClip: (id: string, addToSelection: boolean) => void;
  clearSelection: () => void;
  undo: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  mediaFiles: {},
  clips: {},
  transform: { x: 0, y: 0, scale: 1 },
  selectedClipIds: new Set(),

  addMediaFile: (file) =>
    set((s) => ({ mediaFiles: { ...s.mediaFiles, [file.id]: file } })),

  updateWaveform: (mediaId, data) =>
    set((s) => ({
      mediaFiles: {
        ...s.mediaFiles,
        [mediaId]: { ...s.mediaFiles[mediaId], waveformData: data },
      },
    })),

  addClip: (clip) => {
    snapshot(get().clips);
    set((s) => ({ clips: { ...s.clips, [clip.id]: clip } }));
  },

  updateClip: (id, patch) =>
    set((s) => ({
      clips: { ...s.clips, [id]: { ...s.clips[id], ...patch } },
    })),

  removeClip: (id) => {
    snapshot(get().clips);
    set((s) => {
      const next = { ...s.clips };
      delete next[id];
      const sel = new Set(s.selectedClipIds);
      sel.delete(id);
      return { clips: next, selectedClipIds: sel };
    });
  },

  removeSelectedClips: () => {
    snapshot(get().clips);
    set((s) => {
      const next = { ...s.clips };
      s.selectedClipIds.forEach((id) => delete next[id]);
      return { clips: next, selectedClipIds: new Set() };
    });
  },

  cutClip: (id, atWorldX) => {
    const clip = get().clips[id];
    if (!clip) return;
    const relX = atWorldX - clip.x;
    const ratio = Math.max(0.05, Math.min(0.95, relX / clip.width));
    const cutTime = clip.trimStart + ratio * (clip.trimEnd - clip.trimStart);

    snapshot(get().clips);

    const leftId = crypto.randomUUID();
    const rightId = crypto.randomUUID();
    const leftClip: VideoClip = {
      ...clip,
      id: leftId,
      trimEnd: cutTime,
      width: clip.width * ratio,
      isSelected: false,
      frameCache: new Map(),
    };
    const rightClip: VideoClip = {
      ...clip,
      id: rightId,
      trimStart: cutTime,
      x: clip.x + leftClip.width,
      width: clip.width * (1 - ratio),
      isSelected: false,
      frameCache: new Map(),
    };

    set((s) => {
      const next = { ...s.clips };
      delete next[id];
      next[leftId] = leftClip;
      next[rightId] = rightClip;
      return { clips: next };
    });
  },

  updateFrameCache: (id, timestamp, url) =>
    set((s) => {
      const clip = s.clips[id];
      if (!clip) return {};
      const newCache = new Map(clip.frameCache);
      newCache.set(timestamp, url);
      return { clips: { ...s.clips, [id]: { ...clip, frameCache: newCache } } };
    }),

  setTransform: (t) => set({ transform: t }),

  selectClip: (id, addToSelection) =>
    set((s) => {
      const sel = addToSelection ? new Set(s.selectedClipIds) : new Set<string>();
      if (sel.has(id)) {
        sel.delete(id);
      } else {
        sel.add(id);
      }
      const clips = { ...s.clips };
      for (const cid of Object.keys(clips)) {
        clips[cid] = { ...clips[cid], isSelected: sel.has(cid) };
      }
      return { selectedClipIds: sel, clips };
    }),

  clearSelection: () =>
    set((s) => {
      const clips = { ...s.clips };
      for (const id of Object.keys(clips)) {
        clips[id] = { ...clips[id], isSelected: false };
      }
      return { selectedClipIds: new Set(), clips };
    }),

  undo: () => {
    const raw = undoStack.pop();
    if (!raw) return;
    set({ clips: deserializeClips(raw) });
  },
}));
