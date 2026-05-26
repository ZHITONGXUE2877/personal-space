export function ImportDropZone() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(96,165,250,0.15)',
      border: '3px dashed #60a5fa',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 1000,
    }}>
      <div style={{ textAlign: 'center', color: '#60a5fa' }}>
        <div style={{ fontSize: 48 }}>🎬</div>
        <div style={{ fontSize: 20, fontWeight: 600, marginTop: 12 }}>拖拽视频文件到这里</div>
        <div style={{ fontSize: 14, opacity: 0.7, marginTop: 8 }}>支持 MP4、MOV、WebM 等格式</div>
      </div>
    </div>
  );
}
