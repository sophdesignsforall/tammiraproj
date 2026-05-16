import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';

export default function PsychBadge() {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      background: T.purpleLight, color: T.purple,
      fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 4,
      border: '0.5px solid #DDD6FE', whiteSpace: 'nowrap', letterSpacing: '0.02em',
    }}>
      <Icon name="lock" size={10} color={T.purple} />
      Sensitive — 42 CFR Part 2
    </span>
  );
}
