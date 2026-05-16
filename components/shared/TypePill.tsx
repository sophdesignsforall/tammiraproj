import { T } from '@/lib/tokens';

interface TypePillProps {
  label: string;
  color?: string;
}

export default function TypePill({ label, color = T.blue }: TypePillProps) {
  const bg =
    color === T.blue ? T.blueLight :
    color === T.purple ? T.purpleLight :
    color === T.amber ? T.amberLight :
    color === T.teal ? T.tealLight : '#F1F5F9';

  return (
    <span style={{
      display: 'inline-flex', fontSize: 11, fontWeight: 500,
      padding: '2px 8px', borderRadius: 4, whiteSpace: 'nowrap',
      background: bg, color,
    }}>{label}</span>
  );
}
