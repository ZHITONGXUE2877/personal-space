import { create } from 'zustand';

interface ExportTrackResult {
  trackIndex: number;
  url: string;
  filename: string;
}

interface ExportState {
  isExporting: boolean;
  progress: number;
  logs: string[];
  results: ExportTrackResult[];
  setExporting: (v: boolean) => void;
  setProgress: (n: number) => void;
  appendLog: (msg: string) => void;
  addResult: (r: ExportTrackResult) => void;
  reset: () => void;
}

export const useExportStore = create<ExportState>((set) => ({
  isExporting: false,
  progress: 0,
  logs: [],
  results: [],
  setExporting: (v) => set({ isExporting: v }),
  setProgress: (n) => set({ progress: n }),
  appendLog: (msg) => set((s) => ({ logs: [...s.logs, msg] })),
  addResult: (r) => set((s) => ({ results: [...s.results, r] })),
  reset: () => set({ isExporting: false, progress: 0, logs: [], results: [] }),
}));
