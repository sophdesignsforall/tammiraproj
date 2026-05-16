'use client';
import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import StatusPill from '@/components/shared/StatusPill';
import Btn from '@/components/shared/Btn';

const REFERRALS = [
  { student: 'Marcus Thompson', to: 'Dr. Patel, Psychiatry', reason: 'Anxiety evaluation', date: 'Mar 15, 2026', status: 'active', update: 'Apr 10 — Appointment scheduled May 12' },
  { student: 'Akansha Thomas', to: 'CareHub Clinic', reason: 'CBT therapy intake', date: 'Apr 20, 2026', status: 'pending', update: 'Awaiting provider confirmation' },
  { student: 'Devon Carter', to: 'City Mental Health Center', reason: 'Crisis assessment follow-up', date: 'Apr 2, 2026', status: 'active', update: 'Apr 28 — First session completed' },
];

export default function Referrals() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Btn variant="primary" style={{ fontSize: 12 }}><Icon name="plus" size={12} color="#fff" />Submit referral</Btn>
      </div>
      {REFERRALS.map((r, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.textPrimary }}>{r.student}</div>
              <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 2 }}>Referred to: {r.to}</div>
              <div style={{ fontSize: 12, color: T.textSecondary }}>Reason: {r.reason}</div>
            </div>
            <StatusPill status={r.status} />
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 8, paddingTop: 8, borderTop: `0.5px solid ${T.border}` }}>
            <div><div style={{ fontSize: 10, color: T.textMuted }}>Date submitted</div><div style={{ fontSize: 12, color: T.textPrimary }}>{r.date}</div></div>
            <div><div style={{ fontSize: 10, color: T.textMuted }}>Last update</div><div style={{ fontSize: 12, color: T.textPrimary }}>{r.update}</div></div>
          </div>
        </Card>
      ))}
    </div>
  );
}
