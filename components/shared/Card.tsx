import { T } from '@/lib/tokens';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  noPad?: boolean;
  className?: string;
}

export default function Card({ children, style = {}, noPad = false, className = '' }: CardProps) {
  return (
    <div className={`t-card ${className}`} style={{
      background: T.cardBg,
      border: `0.5px solid ${T.border}`,
      borderRadius: 8,
      padding: noPad ? 0 : '18px 20px',
      ...style,
    }}>{children}</div>
  );
}
