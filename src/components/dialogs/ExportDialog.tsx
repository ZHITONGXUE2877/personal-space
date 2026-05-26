import { useEffect, useRef } from 'react';
import { useUIStore } from '../../store/uiStore';
import { useExportStore } from '../../store/exportStore';
import { useEditorStore } from '../../store/editorStore';
import { exportTracks } from '../../utils/ffmpegExport';
import { detectTracks } from '../../utils/trackDetection';

export function ExportDialog() {
  const close = useUIStore((s) => () => s.setExportDialogOpen(false));
  const { isExporting, progress, logs, results, setExporting, setProgress, appendLog, addResult, reset } = useExportStore();
  const clips = useEditorStore((s) => s.clips);
  const mediaFiles = useEditorStore((s) => s.mediaFiles);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const tracks = detectTracks(Object.values(clips));

  const startExport = async () => {
    reset();
    setExporting(true);
    try {
      const res = await exportTracks(
        Object.values(clips),
        mediaFiles,
        appendLog,
        setProgress,
      );
      res.forEach(addResult);
    } catch (err) {
      appendLog(`导出失败: ${String(err)}`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
    }}>
      <div style={{
        background: '#1e1e2e', borderRadius: 12, padding: 32, width: 520,
        maxHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 16,
        color: '#fff',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>导出视频</h2>
          <button onClick={close} style={{ background: 'none', border: 'none', color: '#888', fontSize: 20, cursor: 'pointer' }}>✕</button>
        </div>

        <div style={{ background: '#111', borderRadius: 8, padding: 16 }}>
          <div style={{ fontSize: 13, color: '#aaa', marginBottom: 8 }}>检测到 {tracks.length} 条轨道：</div>
          {tracks.map((track, i) => (
            <div key={i} style={{ fontSize: 12, color: '#60a5fa', marginBottom: 4 }}>
              轨道 {i + 1}: {track.length} 个片段，将导出为 track_{i + 1}.mp4
            </div>
          ))}
        </div>

        {isExporting && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#aaa', marginBottom: 4 }}>
              <span>导出进度</span><span>{progress}%</span>
            </div>
            <div style={{ background: '#333', borderRadius: 4, height: 8, overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: '#60a5fa', transition: 'width 0.3s' }} />
            </div>
          </div>
        )}

        {logs.length > 0 && (
          <div style={{
            background: '#0a0a0a', borderRadius: 6, padding: 12,
            fontFamily: 'monospace', fontSize: 11, color: '#4ade80',
            maxHeight: 200, overflowY: 'auto', flexShrink: 0,
          }}>
            {logs.map((log, i) => <div key={i}>{log}</div>)}
            <div ref={logEndRef} />
          </div>
        )}

        {results.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 13, color: '#4ade80' }}>导出完成 ✓</div>
            {results.map((r) => (
              <a
                key={r.trackIndex}
                href={r.url}
                download={r.filename}
                style={{
                  display: 'block', padding: '8px 16px', background: '#22c55e',
                  color: '#fff', textDecoration: 'none', borderRadius: 6, textAlign: 'center', fontSize: 14,
                }}
              >
                下载 {r.filename}
              </a>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button
            onClick={close}
            style={{ padding: '8px 20px', background: '#333', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            取消
          </button>
          <button
            onClick={startExport}
            disabled={isExporting || tracks.length === 0}
            style={{
              padding: '8px 20px', background: isExporting ? '#444' : '#3b82f6',
              color: '#fff', border: 'none', borderRadius: 6, cursor: isExporting ? 'not-allowed' : 'pointer',
            }}
          >
            {isExporting ? '导出中...' : '开始导出'}
          </button>
        </div>
      </div>
    </div>
  );
}
