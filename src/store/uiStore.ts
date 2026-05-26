import { create } from 'zustand';
import { Tool } from '../types';

interface UIState {
  activeTool: Tool;
  isExportDialogOpen: boolean;
  isDragOver: boolean;
  setActiveTool: (tool: Tool) => void;
  setExportDialogOpen: (open: boolean) => void;
  setDragOver: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTool: 'select',
  isExportDialogOpen: false,
  isDragOver: false,
  setActiveTool: (tool) => set({ activeTool: tool }),
  setExportDialogOpen: (open) => set({ isExportDialogOpen: open }),
  setDragOver: (v) => set({ isDragOver: v }),
}));
