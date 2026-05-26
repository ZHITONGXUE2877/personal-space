import { useUIStore } from '../../store/uiStore';
import { useEditorStore } from '../../store/editorStore';
import { Tool } from '../../types';

const tools: { id: Tool; label: string; key: string; icon: string }[] = [
  { id: 'select', label: '选择', key: 'V', icon: '↖' },
  { id: 'cut', label: '裁剪', key: 'C', icon: '✂' },
  { id: 'pan', label: '平移', key: 'H', icon: '✋' },
];

export function Toolbar() {
  const activeTool = useUIStore((s) => s.activeTool);
  const setActiveTool = useUIStore((s) => s.setActiveTool);
  const setExportDialogOpen = useUIStore((s) => s.setExportDialogOpen);
  const transform = useEditorStore((s) => s.transform);
  const setTransform = useEditorStore((s) => s.setTransform);

  const zoom = (delta: number) => {
    const newScale = Math.max(0.05, Math.min(8, transform.scale * (delta > 0 ? 1.2 : 0.83)));
    setTransform({ ...transform, scale: newScale });
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 16px',
      background: '#1e1e2e',
      borderBottom: '1px solid #333',
      flexShrink: 0,
    }}>
      <span style={{ color: '#60a5fa', fontWeight: 700, fontSize: 15, marginRight: 8 }}>
        🎬 视频画布
      </span>

      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => setActiveTool(tool.id)}
          title={`${tool.label} (${tool.key})`}
          style={{
            padding: '6px 14px',
            background: activeTool === tool.id ? '#3b82f6' : '#333',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <span>{tool.icon}</span>
          <span>{tool.label}</span>
          <span style={{ fontSize: 10, opacity: 0.6 }}>{tool.key}</span>
        </button>
      ))}

      <div style={{ width: 1, height: 24, background: '#444', margin: '0 4px' }} />

      <button onClick={() => zoom(1)} title="放大" style={btnStyle}>＋</button>
      <span style={{ color: '#aaa', fontSize: 12, minWidth: 50, textAlign: 'center' }}>
        {Math.round(transform.scale * 100)}%
      </span>
      <button onClick={() => zoom(-1)} title="缩小" style={btnStyle}>－</button>
      <button
        onClick={() => setTransform({ x: 0, y: 0, scale: 1 })}
        title="重置视图"
        style={btnStyle}
      >
        重置
      </button>

      <div style={{ flex: 1 }} />

      <button
        onClick={() => setExportDialogOpen(true)}
        style={{
          padding: '6px 18px',
          background: '#22c55e',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          cursor: 'pointer',
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        导出视频
      </button>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: '5px 10px',
  background: '#333',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 13,
};
