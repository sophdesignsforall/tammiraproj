'use client';
import { useState, useEffect, useRef } from 'react';
import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';

interface PasskeyGateProps {
  label: string;
  onUnlock: () => void;
}

export default function PasskeyGate({ label, onUnlock }: PasskeyGateProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  const handleSubmit = () => {
    if (pin === '1234') {
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setPin('');
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '48px 24px', gap: 20,
      background: T.purpleLight, borderRadius: 8, border: '1px solid #DDD6FE',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        background: '#EDE9FE', border: '2px solid #DDD6FE',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="lock" size={22} color={T.purple} />
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.purple, marginBottom: 6 }}>{label}</div>
        <div style={{ fontSize: 12, color: '#5B21B6', maxWidth: 320, lineHeight: 1.6 }}>
          This section requires additional authentication.<br />
          Access is restricted and fully logged per 42 CFR Part 2.
        </div>
      </div>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        animation: shake ? 'shakeInput 0.4s ease' : 'none',
      }}>
        <input
          ref={inputRef}
          type="password"
          value={pin}
          onChange={e => setPin(e.target.value.slice(0, 6))}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          placeholder="Enter passkey"
          maxLength={6}
          style={{
            width: 200, padding: '10px 14px', textAlign: 'center',
            border: `1.5px solid ${error ? T.red : '#DDD6FE'}`,
            borderRadius: 8, fontSize: 20, letterSpacing: 8,
            fontFamily: 'Inter, sans-serif', outline: 'none',
            background: '#fff', color: T.textPrimary,
            transition: 'border-color 0.15s',
          }}
        />
        {error && <div style={{ fontSize: 12, color: T.red, fontWeight: 500 }}>Incorrect passkey. Try again.</div>}
        <button onClick={handleSubmit} style={{
          padding: '9px 28px', borderRadius: 6, background: T.purple,
          color: '#fff', fontSize: 13, fontWeight: 500, border: 'none',
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
        }}>Unlock</button>
        <div style={{ fontSize: 11, color: '#7C3AED', opacity: 0.7 }}>Demo passkey: 1234</div>
      </div>
    </div>
  );
}
