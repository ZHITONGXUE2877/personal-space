import { useEffect } from 'react';
import { Toolbar } from './components/toolbar/Toolbar';
import { MediaBin } from './components/sidebar/MediaBin';
import { CanvasRoot } from './components/canvas/CanvasRoot';
import { ExportDialog } from './components/dialogs/ExportDialog';
import { useUIStore } from './store/uiStore';
import { useEditorStore } from './store/editorStore';

export default function App() {
  const setActiveTool = useUIStore((s) => s.setActiveTool);
  const isExportDialogOpen = useUIStore((s) => s.isExportDialogOpen);
  const removeSelectedClips = useEditorStore((s) => s.removeSelectedClips);
  const undo = useEditorStore((s) => s.undo);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'v' || e.key === 'V') setActiveTool('select');
      if (e.key === 'c' || e.key === 'C') setActiveTool('cut');
      if (e.key === 'h' || e.key === 'H') setActiveTool('pan');
      if (e.key === ' ') { e.preventDefault(); setActiveTool('pan'); }
      if (e.key === 'Delete' || e.key === 'Backspace') removeSelectedClips();
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') setActiveTool('select');
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [setActiveTool, removeSelectedClips, undo]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#111',
      color: '#fff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      overflow: 'hidden',
    }}>
      <Toolbar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <MediaBin />
        <CanvasRoot />
      </div>
      {isExportDialogOpen && <ExportDialog />}
    </div>
  );
}
