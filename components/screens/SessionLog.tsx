'use client';
import { T } from '@/lib/tokens';
import { SESSION_LOG_ROWS } from '@/lib/data';
import type { Session } from '@/lib/types';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import TypePill from '@/components/shared/TypePill';

interface SessionLogProps {
  onViewSession: (session: Session) => void;
}

export default function SessionLog({ onViewSession }: SessionLogProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Card>
        <SectionLabel>Recent Sessions</SectionLabel>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Date', 'Student', 'Module', 'Type', 'Duration', 'Status', ''].map(h => (
                <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '6px 0 6px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SESSION_LOG_ROWS.map((r, i) => (
              <tr key={i}
                style={{
                  background: r.missing ? T.redLight : r.status === 'no-show' ? T.redLight : r.status === 'left-early' ? T.amberLight + '80' : 'transparent',
                  borderBottom: `0.5px solid ${T.border}`, cursor: 'pointer',
                }}
                onClick={() => onViewSession(r)}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
                <td style={{ padding: '10px 0', fontSize: 12, color: T.textMuted }}>{r.date}</td>
                <td style={{ padding: '10px 0', fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{r.student}</td>
                <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{r.module}</td>
                <td style={{ padding: '10px 0' }}><TypePill label={r.type} color={r.type === 'Group' ? T.blue : T.slate} /></td>
                <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{r.duration}</td>
                <td style={{ padding: '10px 0' }}><StatusPill status={r.status} /></td>
                <td style={{ padding: '10px 0' }}>
                  {r.missing && (
                    <span style={{ fontSize: 11, color: '#991B1B', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Icon name="alert" size={11} color={T.red} />No documentation
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
