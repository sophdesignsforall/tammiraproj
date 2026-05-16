import { T } from '@/lib/tokens';

interface AttendanceDotProps {
  state: string;
  size?: number;
}

export default function AttendanceDot({ state, size = 8 }: AttendanceDotProps) {
  const colors: Record<string, string> = {
    teal: T.teal,
    amber: T.amber,
    red: T.red,
    slate: '#CBD5E1',
  };
  return (
    <span style={{
      display: 'inline-block', width: size, height: size, borderRadius: '50%',
      background: colors[state] || '#CBD5E1', flexShrink: 0,
    }} />
  );
}
