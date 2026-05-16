'use client';
import { T } from '@/lib/tokens';
import { TODAY_SESSIONS, ACTION_QUEUE } from '@/lib/data';
import type { Session } from '@/lib/types';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import TypePill from '@/components/shared/TypePill';

interface DashboardProps {
  onNav: (id: string) => void;
  onViewSession: (session: Session) => void;
  onViewStudent: (id: string) => void;
}

export default function Dashboard({ onNav, onViewSession, onViewStudent }: DashboardProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* URGENT TRIAGE BAR */}
      <div style={{
        background: T.redLight, border: '0.5px solid #FECACA',
        borderRadius: 8, padding: '10px 16px',
        display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap',
      }}>
        <Icon name="alert" size={14} color={T.red} />
        <span style={{ fontSize: 12, fontWeight: 600, color: '#991B1B', marginRight: 4 }}>Action required:</span>
        {[
          { text: '3 sessions missing documentation', page: 'session-log' },
          { text: '2 attendance flags', page: 'attendance-flags' },
          { text: '1 transfer request pending approval', page: 'transfer-requests' },
        ].map((item, i, arr) => (
          <span key={i}>
            <span onClick={() => onNav(item.page)} style={{
              fontSize: 12, color: '#991B1B', fontWeight: 500, cursor: 'pointer',
              textDecoration: 'underline', textDecorationColor: '#FECACA',
            }}>{item.text}</span>
            {i < arr.length - 1 && <span style={{ color: '#FECACA', fontSize: 12 }}> · </span>}
          </span>
        ))}
      </div>

      {/* STAT ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[
          { label: 'Sessions today',              value: '6',  sub: '2 upcoming',      accent: null,    page: 'session-log' },
          { label: 'Attendance flags',            value: '2',  sub: 'Requires review', accent: T.amber, page: 'attendance-flags' },
          { label: 'Documents unreviewed',        value: '4',  sub: 'In inbox',        accent: null,    page: 'inbox' },
          { label: 'Students with medication due',value: '3',  sub: 'Check-in needed', accent: T.amber, page: 'medications-due' },
        ].map((s, i) => (
          <div key={i} onClick={() => onNav(s.page)} style={{
            background: s.accent ? (s.accent === T.amber ? T.amberLight : T.redLight) : T.cardBg,
            border: `0.5px solid ${s.accent ? (s.accent === T.amber ? '#FDE68A' : '#FECACA') : T.border}`,
            borderRadius: 8, padding: '16px 18px', cursor: 'pointer', transition: 'filter 0.12s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
            <div style={{ fontSize: 11, color: s.accent ? (s.accent === T.amber ? '#92400E' : '#991B1B') : T.textSecondary, fontWeight: 500, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 500, color: s.accent || T.textPrimary, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: s.accent ? (s.accent === T.amber ? '#B45309' : '#DC2626') : T.textMuted, marginTop: 5 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* TWO-COL */}
      <div style={{ display: 'grid', gridTemplateColumns: '55fr 45fr', gap: 12, alignItems: 'start' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <SectionLabel>My Schedule — Today, May 4</SectionLabel>
            <button onClick={() => onNav('schedule')} style={{
              fontSize: 11, color: T.teal, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
            }}>Add session +</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {TODAY_SESSIONS.map((s, i) => (
              <div key={i} onClick={() => onViewSession(s)} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '9px 8px',
                borderBottom: i < TODAY_SESSIONS.length - 1 ? `0.5px solid ${T.border}` : 'none',
                cursor: 'pointer', borderRadius: 5, transition: 'background 0.1s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#F8FAFB'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <div style={{ width: 58, fontSize: 11, color: T.textMuted, flexShrink: 0 }}>{s.time}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.student}</div>
                  <div style={{ fontSize: 11, color: T.textMuted, marginTop: 1 }}>{s.module}</div>
                </div>
                <TypePill label={s.type} color={s.type === 'Group' ? T.blue : T.slate} />
                <StatusPill status={s.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <SectionLabel>Action Queue</SectionLabel>
            <button onClick={() => onNav('alerts')} style={{ fontSize: 11, color: T.teal, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>View all</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {ACTION_QUEUE.map((a, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '10px 0 10px 12px',
                borderLeft: `3px solid ${a.color}`,
                borderBottom: i < ACTION_QUEUE.length - 1 ? `0.5px solid ${T.border}` : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, color: T.textPrimary, lineHeight: 1.45 }}>{a.label}</div>
                </div>
                <button onClick={() => onNav(a.page)} style={{
                  fontSize: 11, fontWeight: 500, color: T.textSecondary,
                  background: '#fff', border: `0.5px solid ${T.border}`,
                  borderRadius: 4, padding: '3px 9px', cursor: 'pointer',
                  fontFamily: 'Inter,sans-serif', whiteSpace: 'nowrap', flexShrink: 0,
                }}>{a.cta}</button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* HIPAA NOTICE */}
      <div style={{
        background: '#F8FAFC', border: `0.5px solid ${T.border}`, borderRadius: 6,
        padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8,
        fontSize: 11, color: T.textMuted,
      }}>
        <Icon name="shield" size={12} color={T.textMuted} />
        This dashboard displays PHI including psychiatric data protected under 42 CFR Part 2 and HIPAA §164.312. Access is logged.
      </div>
    </div>
  );
}
