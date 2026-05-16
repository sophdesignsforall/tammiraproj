'use client';
import { T } from '@/lib/tokens';
import { TODAY_SESSIONS } from '@/lib/data';
import type { Session } from '@/lib/types';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import TypePill from '@/components/shared/TypePill';
import Btn from '@/components/shared/Btn';

interface ScheduleProps {
  onViewSession: (session: Session) => void;
}

export default function Schedule({ onViewSession }: ScheduleProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Btn variant="primary" style={{ fontSize: 12 }}><Icon name="plus" size={12} color="#fff" />Add session</Btn>
      </div>
      <Card>
        <SectionLabel>Today — May 4, 2026</SectionLabel>
        {TODAY_SESSIONS.map((s, i) => (
          <div key={i}
            onClick={() => onViewSession(s)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '10px 8px',
              borderBottom: i < TODAY_SESSIONS.length - 1 ? `0.5px solid ${T.border}` : 'none',
              cursor: 'pointer', borderRadius: 5,
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#F8FAFB'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <div style={{ width: 60, fontSize: 11, color: T.textMuted, flexShrink: 0 }}>{s.time}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{s.student}</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 1 }}>{s.module}</div>
            </div>
            <TypePill label={s.type} color={s.type === 'Group' ? T.blue : T.slate} />
            <StatusPill status={s.status} />
          </div>
        ))}
      </Card>
    </div>
  );
}
