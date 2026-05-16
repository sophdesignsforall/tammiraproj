'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import { CONSENT_FORMS } from '@/lib/data';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import PsychBadge from '@/components/shared/PsychBadge';
import Btn from '@/components/shared/Btn';

interface ConsentFormsProps {
  onNav: (id: string) => void;
}

export default function ConsentForms({ onNav }: ConsentFormsProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = CONSENT_FORMS.filter(f => {
    if (activeFilter === 'All') return true;
    return f.status === activeFilter.toLowerCase();
  });

  const f = CONSENT_FORMS.find(x => x.id === selected);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All', 'Active', 'Expiring', 'Expired'].map(s => (
            <button key={s} onClick={() => setActiveFilter(s)} style={{
              fontSize: 12, padding: '4px 12px', borderRadius: 5,
              background: activeFilter === s ? T.teal : '#fff',
              color: activeFilter === s ? '#fff' : T.textSecondary,
              border: `0.5px solid ${activeFilter === s ? T.teal : T.border}`,
              cursor: 'pointer', fontFamily: 'Inter,sans-serif',
            }}>{s}</button>
          ))}
        </div>
        <Btn variant="primary" style={{ fontSize: 12 }}>
          <Icon name="plus" size={12} color="#fff" />Request new consent
        </Btn>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'start' }}>
        <Card noPad style={{ flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F8FAFB' }}>
                {['Student', 'Form', 'Signed by', 'Signed date', 'Expires', 'Status', ''].map(h => (
                  <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '10px 16px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}`, whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((form) => (
                <tr key={form.id}
                  onClick={() => setSelected(form.id === selected ? null : form.id)}
                  style={{
                    cursor: 'pointer', borderBottom: `0.5px solid ${T.border}`,
                    background: selected === form.id ? T.tealLight : form.status === 'expired' ? T.redLight + '80' : form.status === 'expiring' ? T.amberLight + '80' : 'transparent',
                    transition: 'filter 0.1s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
                  <td style={{ padding: '11px 16px', fontSize: 13, fontWeight: 500, color: T.textPrimary }}>{form.student}</td>
                  <td style={{ padding: '11px 16px' }}>
                    <div style={{ fontSize: 12, color: T.textPrimary }}>{form.form}</div>
                    {form.hasPsych && <div style={{ marginTop: 3 }}><PsychBadge /></div>}
                  </td>
                  <td style={{ padding: '11px 16px', fontSize: 12, color: T.textSecondary }}>{form.signedBy}</td>
                  <td style={{ padding: '11px 16px', fontSize: 12, color: T.textMuted }}>{form.signed}</td>
                  <td style={{ padding: '11px 16px', fontSize: 12, color: form.status === 'expired' ? '#991B1B' : form.status === 'expiring' ? '#92400E' : T.textMuted, fontWeight: form.status !== 'active' ? 600 : 400 }}>{form.expires}</td>
                  <td style={{ padding: '11px 16px' }}><StatusPill status={form.status} /></td>
                  <td style={{ padding: '11px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                      <button style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, border: `0.5px solid ${T.border}`, background: '#fff', cursor: 'pointer', color: T.textSecondary, fontFamily: 'Inter,sans-serif' }}>View</button>
                      {(form.status === 'expiring' || form.status === 'expired') && (
                        <button style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, border: '0.5px solid #FDE68A', background: T.amberLight, cursor: 'pointer', color: '#92400E', fontFamily: 'Inter,sans-serif' }}>Renew</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {f && (
          <Card style={{ width: 280, flexShrink: 0 }}>
            <SectionLabel>Consent Detail</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Student', f.student], ['School', f.school], ['Form', f.form], ['Signed by', f.signedBy], ['Signed', f.signed], ['Expires', f.expires]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{l}</div>
                  <div style={{ fontSize: 12, color: T.textPrimary }}>{v}</div>
                </div>
              ))}
              {f.hasPsych && <div style={{ marginTop: 4 }}><PsychBadge /></div>}
              <StatusPill status={f.status} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                <Btn variant="primary" style={{ fontSize: 12, justifyContent: 'center' }}>
                  <Icon name="download" size={12} color="#fff" />Download PDF
                </Btn>
                {(f.status === 'expiring' || f.status === 'expired') && (
                  <Btn variant="amber" style={{ fontSize: 12, justifyContent: 'center' }}>Request renewal</Btn>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>

      <div style={{ background: '#F8FAFC', border: `0.5px solid ${T.border}`, borderRadius: 6, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: T.textMuted }}>
        <Icon name="shield" size={12} color={T.textMuted} />
        Consent forms containing psychiatric data are governed by 42 CFR Part 2 in addition to HIPAA. Access is logged.
      </div>
    </div>
  );
}
