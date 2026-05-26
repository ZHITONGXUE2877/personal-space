import { useEditorStore } from '../../store/editorStore';
import { VideoClip } from '../clip/VideoClip';

export function CanvasWorld() {
  const transform = useEditorStore((s) => s.transform);
  const clips = useEditorStore((s) => s.clips);

  const style: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    transformOrigin: '0 0',
    transform: `matrix(${transform.scale}, 0, 0, ${transform.scale}, ${transform.x}, ${transform.y})`,
    willChange: 'transform',
  };

  return (
    <div style={style}>
      {Object.values(clips).map((clip) => (
        <VideoClip key={clip.id} clip={clip} />
      ))}
    </div>
  );
}
