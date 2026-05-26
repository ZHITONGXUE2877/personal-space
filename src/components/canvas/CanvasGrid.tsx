import { useEditorStore } from '../../store/editorStore';

const DOT_SPACING = 40;

export function CanvasGrid() {
  const { x, y, scale } = useEditorStore((s) => s.transform);
  const spacing = DOT_SPACING * scale;
  const offsetX = ((x % spacing) + spacing) % spacing;
  const offsetY = ((y % spacing) + spacing) % spacing;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, #444 1px, transparent 1px)',
        backgroundSize: `${spacing}px ${spacing}px`,
        backgroundPosition: `${offsetX}px ${offsetY}px`,
      }}
    />
  );
}
