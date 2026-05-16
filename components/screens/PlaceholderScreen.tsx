import { T } from '@/lib/tokens';
import Card from '@/components/shared/Card';

interface PlaceholderScreenProps {
  title: string;
}

export default function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  return (
    <Card style={{ padding: '40px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 13, color: T.textMuted, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 11, color: T.textMuted }}>Full content available in production</div>
    </Card>
  );
}
