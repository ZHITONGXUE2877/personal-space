import { useRef } from 'react';
import { useCanvasPan } from '../../hooks/useCanvasPan';
import { useFileDrop } from '../../hooks/useFileDrop';
import { useEditorStore } from '../../store/editorStore';
import { useUIStore } from '../../store/uiStore';
import { CanvasGrid } from './CanvasGrid';
import { CanvasWorld } from './CanvasWorld';
import { ImportDropZone } from '../dialogs/ImportDropZone';

export function CanvasRoot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const clearSelection = useEditorStore((s) => s.clearSelection);
  const activeTool = useUIStore((s) => s.activeTool);
  const isDragOver = useUIStore((s) => s.isDragOver);

  useCanvasPan(containerRef);
  const { onDragOver, onDragLeave, onDrop } = useFileDrop(containerRef);

  const cursor =
    activeTool === 'pan' ? 'grab' :
    activeTool === 'cut' ? 'crosshair' :
    'default';

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        flex: 1,
        overflow: 'hidden',
        background: '#111',
        cursor,
        userSelect: 'none',
      }}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => clearSelection()}
    >
      <CanvasGrid />
      <CanvasWorld />
      {isDragOver && <ImportDropZone />}
    </div>
  );
}
