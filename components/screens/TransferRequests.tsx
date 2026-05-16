'use client';
import { T } from '@/lib/tokens';
import { TRANSFER_ROWS } from '@/lib/data';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import StatusPill from '@/components/shared/StatusPill';
import PsychBadge from '@/components/shared/PsychBadge';

interface TransferRequestsProps {
  onOpenModal: () => void;
}

export default function TransferRequests({ onOpenModal }: TransferRequestsProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Card noPad>
        {TRANSFER_ROWS.map((t, i, arr) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < arr.length - 1 ? `0.5px solid ${T.border}` : 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.textPrimary }}>{t.student}</span>
                <span style={{ fontSize: 11, color: T.textMuted }}>{t.id}</span>
                {t.hasPsych && <PsychBadge />}
              </div>
              <div style={{ fontSize: 12, color: T.textSecondary }}>{t.doc}</div>
            </div>
            <div style={{ fontSize: 12, color: T.textSecondary, flex: 1 }}>
              <div>{t.from}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2, color: T.textMuted }}>
                <Icon name="chevronRight" size={10} color={T.textMuted} />{t.to}
              </div>
            </div>
            <div style={{ fontSize: 11, color: T.textMuted, width: 90, flexShrink: 0 }}>{t.date}</div>
            <StatusPill status={t.status} />
            {t.status === 'pending' && (
              <button onClick={onOpenModal} style={{
                fontSize: 12, fontWeight: 500, padding: '6px 14px', borderRadius: 6,
                background: T.teal, color: '#fff', border: 'none', cursor: 'pointer',
                fontFamily: 'Inter,sans-serif', whiteSpace: 'nowrap',
              }}>Review</button>
            )}
          </div>
        ))}
      </Card>
      <div style={{ background: '#F8FAFC', border: `0.5px solid ${T.border}`, borderRadius: 6, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: T.textMuted }}>
        <Icon name="shield" size={12} color={T.textMuted} />
        Transfer requests are logged per HIPAA §164.512. Psychiatric records require 42 CFR Part 2 consent.
      </div>
    </div>
  );
}
