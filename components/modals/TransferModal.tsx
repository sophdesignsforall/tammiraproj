'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';
import Btn from '@/components/shared/Btn';
import PsychBadge from '@/components/shared/PsychBadge';

interface TransferModalProps {
  onClose: () => void;
}

export default function TransferModal({ onClose }: TransferModalProps) {
  const [checked, setChecked] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const hasPsych = true;

  if (confirmed) return (
    <div className="t-modal-overlay" style={{
      position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)',
      backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 300, padding: 16,
      animation: 'overlayIn 0.2s ease',
    }} onClick={onClose}>
      <div className="t-modal-panel" style={{
        background: T.cardBg, borderRadius: 12, width: 440, maxWidth: '100%',
        padding: '36px 32px', textAlign: 'center',
        border: `0.5px solid ${T.border}`, boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%', background: T.greenLight,
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
        }}>
          <Icon name="check" size={22} color={T.green} />
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, color: T.textPrimary, marginBottom: 6 }}>Transfer Authorized</div>
        <div style={{ fontSize: 13, color: T.textSecondary, marginBottom: 20, lineHeight: 1.6 }}>
          Annual Physical Exam 2025 has been authorized for transfer to Dr. Rivera at CareHub Clinic. This action has been logged.
        </div>
        <Btn variant="primary" onClick={onClose}>Done</Btn>
      </div>
    </div>
  );

  return (
    <div className="t-modal-overlay" style={{
      position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)',
      backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 300,
      animation: 'overlayIn 0.2s ease',
    }} onClick={onClose}>
      <div className="t-modal-panel" style={{
        background: T.cardBg, borderRadius: 12, width: 480, maxWidth: '100%',
        border: `0.5px solid ${T.border}`, boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        overflow: 'hidden',
      }} onClick={e => e.stopPropagation()}>
        <div className="t-modal-grabber" style={{
          width: 38, height: 4, background: '#D4D4D4', borderRadius: 2,
          margin: '10px auto 6px', flexShrink: 0,
        }} />
        <div style={{
          padding: '16px 22px', borderBottom: `0.5px solid ${T.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 500, color: T.textPrimary }}>Approve transfer request</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 2 }}>Review before authorizing PHI transfer</div>
          </div>
          <button onClick={onClose} style={{
            width: 28, height: 28, borderRadius: 6, border: `0.5px solid ${T.border}`,
            background: '#F9FAFB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="close" size={12} color={T.textSecondary} />
          </button>
        </div>

        <div style={{ padding: '18px 22px' }}>
          <div style={{
            background: '#F9FAFB', border: `0.5px solid ${T.border}`,
            borderRadius: 6, padding: '4px 0', marginBottom: 14,
          }}>
            {[
              ['Student', 'Marcus T. · Grade 9 · ID #4421'],
              ['Document', 'Annual Physical Exam 2025 (PDF · 2.4 MB)'],
              ['Contains', null],
              ['From', 'Lincoln High School · Nurse Sophia Nguyen'],
              ['To', 'CareHub Clinic · Dr. Rivera, MD'],
              ['Requested', 'April 30, 2026 at 2:14 PM'],
            ].map(([l, v], i, arr) => (
              <div key={String(l)} style={{
                display: 'flex', alignItems: 'center',
                padding: '9px 14px',
                borderBottom: i < arr.length - 1 ? '0.5px solid #F1F5F9' : 'none',
                gap: 10,
              }}>
                <span style={{ fontSize: 12, color: T.textMuted, width: 80, flexShrink: 0 }}>{l}</span>
                {l === 'Contains' ? <PsychBadge /> : (
                  <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{v}</span>
                )}
              </div>
            ))}
          </div>

          {hasPsych && (
            <div style={{
              background: T.amberLight, border: '0.5px solid #FDE68A',
              borderRadius: 6, padding: '10px 14px', marginBottom: 14,
              display: 'flex', alignItems: 'flex-start', gap: 10,
            }}>
              <Icon name="alert" size={13} color={T.amber} />
              <div style={{ fontSize: 12, color: '#78350F', lineHeight: 1.6 }}>
                <strong>42 CFR Part 2 notice:</strong> This document contains psychiatric information. The receiving provider must have specific written consent to receive this record.
              </div>
            </div>
          )}

          <div style={{
            background: '#FFFBEB', border: '0.5px solid #FDE68A',
            borderRadius: 6, padding: '12px 14px',
            display: 'flex', alignItems: 'flex-start', gap: 10,
          }}>
            <input
              type="checkbox"
              id="hipaa-check"
              checked={checked}
              onChange={e => setChecked(e.target.checked)}
              style={{ width: 18, height: 18, marginTop: 1, accentColor: T.teal, cursor: 'pointer', flexShrink: 0 }}
            />
            <label htmlFor="hipaa-check" style={{ fontSize: 12, color: '#78350F', lineHeight: 1.6, cursor: 'pointer' }}>
              I confirm this transfer is authorized under FERPA/HIPAA (and 42 CFR Part 2 if applicable) and the receiving provider is verified.
            </label>
          </div>
        </div>

        <div style={{
          padding: '14px 22px', borderTop: `0.5px solid ${T.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10,
        }}>
          <button onClick={onClose} style={{
            fontSize: 13, color: T.textSecondary, background: 'none', border: 'none',
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>Cancel</button>
          <Btn variant="primary" disabled={!checked} onClick={() => setConfirmed(true)} style={{ opacity: checked ? 1 : 0.4 }}>
            Confirm transfer
          </Btn>
        </div>
      </div>
    </div>
  );
}
