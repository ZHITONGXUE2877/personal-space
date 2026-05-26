import { useEditorStore } from '../../store/editorStore';
import { formatDuration } from '../../utils/timeFormat';

export function MediaBin() {
  const mediaFiles = useEditorStore((s) => s.mediaFiles);
  const files = Object.values(mediaFiles);

  return (
    <div style={{
      width: 220,
      background: '#1a1a2e',
      borderRight: '1px solid #333',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #333', fontSize: 13, color: '#aaa', fontWeight: 600 }}>
        媒体库 ({files.length})
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {files.length === 0 ? (
          <div style={{ padding: 20, textAlign: 'center', color: '#555', fontSize: 12 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📁</div>
            拖拽视频到右侧画布导入
          </div>
        ) : (
          files.map((f) => (
            <div key={f.id} style={{
              padding: '10px 12px',
              borderBottom: '1px solid #222',
              cursor: 'default',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20 }}>{f.hasVideo ? '🎬' : '🎵'}</span>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: 12, color: '#ddd', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {f.name}
                  </div>
                  <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>
                    {formatDuration(f.durationSec)}
                    {f.hasVideo && f.videoWidth > 0 && ` · ${f.videoWidth}×${f.videoHeight}`}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
