import { useCallback, useEffect, useRef } from 'react';
import { useEditorStore } from '../store/editorStore';
import { useUIStore } from '../store/uiStore';

const MIN_SCALE = 0.05;
const MAX_SCALE = 8;

export function useCanvasPan(containerRef: React.RefObject<HTMLDivElement | null>) {
  const setTransform = useEditorStore((s) => s.setTransform);
  const getTransform = () => useEditorStore.getState().transform;
  const activeTool = useUIStore((s) => s.activeTool);

  const isPanning = useRef(false);
  const panStart = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const activeToolRef = useRef(activeTool);
  activeToolRef.current = activeTool;

  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const t = getTransform();
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, t.scale * factor));
    const rect = containerRef.current!.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    const worldX = (clientX - t.x) / t.scale;
    const worldY = (clientY - t.y) / t.scale;
    setTransform({
      scale: newScale,
      x: clientX - worldX * newScale,
      y: clientY - worldY * newScale,
    });
  }, [setTransform, containerRef]);

  const onPointerDown = useCallback((e: PointerEvent) => {
    const isMiddleMouse = e.button === 1;
    const isSpacePan = activeToolRef.current === 'pan' && e.button === 0;
    if (!isMiddleMouse && !isSpacePan) return;
    e.preventDefault();
    isPanning.current = true;
    const t = getTransform();
    panStart.current = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: PointerEvent) => {
    if (!isPanning.current) return;
    const dx = e.clientX - panStart.current.x;
    const dy = e.clientY - panStart.current.y;
    setTransform({
      ...getTransform(),
      x: panStart.current.tx + dx,
      y: panStart.current.ty + dy,
    });
  }, [setTransform]);

  const onPointerUp = useCallback(() => {
    isPanning.current = false;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
    };
  }, [onWheel, onPointerDown, onPointerMove, onPointerUp, containerRef]);
}
