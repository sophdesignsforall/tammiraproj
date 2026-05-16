import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';

interface CalloutProps {
  color: 'red' | 'amber' | 'blue' | 'teal';
  children: React.ReactNode;
}

export default function Callout({ color, children }: CalloutProps) {
  const bgMap = { red: T.redLight, amber: T.amberLight, blue: T.blueLight, teal: T.tealLight };
  const borderMap = { red: '#FECACA', amber: '#FDE68A', blue: '#BFDBFE', teal: '#BDD3EF' };
  const colorMap = { red: '#991B1B', amber: '#92400E', blue: '#1E4A8C', teal: '#1E4A8C' };
  const iconColorMap = { red: T.red, amber: T.amber, blue: T.blue, teal: T.teal };

  return (
    <div style={{
      background: bgMap[color],
      border: `0.5px solid ${borderMap[color]}`,
      borderRadius: 6, padding: '9px 13px',
      fontSize: 12, color: colorMap[color],
      display: 'flex', alignItems: 'flex-start', gap: 8,
    }}>
      <Icon name="alert" size={13} color={iconColorMap[color]} />
      <span>{children}</span>
    </div>
  );
}
