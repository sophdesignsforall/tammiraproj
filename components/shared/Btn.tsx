'use client';
import { T } from '@/lib/tokens';

interface BtnProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'amber' | 'ghost';
  onClick?: () => void;
  disabled?: boolean;
  style?: React.CSSProperties;
  type?: 'button' | 'submit' | 'reset';
}

export default function Btn({
  children, variant = 'primary', onClick, disabled = false, style = {}, type = 'button'
}: BtnProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '7px 14px', borderRadius: 6, fontSize: 13, fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer', border: 'none',
    fontFamily: 'Inter, sans-serif', transition: 'all 0.13s',
    whiteSpace: 'nowrap', ...style,
  };
  const variants: Record<string, React.CSSProperties> = {
    primary:  { background: T.teal,        color: '#fff',              opacity: disabled ? 0.5 : 1 },
    outline:  { background: '#fff',        color: T.textSecondary,     border: `0.5px solid ${T.border}` },
    amber:    { background: T.amberLight,  color: '#92400E',           border: '0.5px solid #FDE68A' },
    ghost:    { background: 'transparent', color: T.textSecondary,     padding: '7px 10px' },
  };
  return (
    <button type={type} style={{ ...base, ...variants[variant] }} onClick={disabled ? undefined : onClick} disabled={disabled}>
      {children}
    </button>
  );
}
