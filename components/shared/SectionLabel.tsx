import { T } from '@/lib/tokens';

interface SectionLabelProps {
  children: React.ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 500, color: T.textMuted,
      textTransform: 'uppercase', letterSpacing: '0.08em',
      marginBottom: 10,
    }}>{children}</div>
  );
}
