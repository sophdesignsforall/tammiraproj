'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import { INBOX_DOCS } from '@/lib/data';
import Icon from '@/components/Icon';
import StatusPill from '@/components/shared/StatusPill';
import PsychBadge from '@/components/shared/PsychBadge';
import Callout from '@/components/shared/Callout';
import Btn from '@/components/shared/Btn';

interface InboxProps {
  onNav: (id: string) => void;
}

export default function Inbox({ onNav }: InboxProps) {
  const [selected, setSelected] = useState(1);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = INBOX_DOCS.filter(d => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Unread') return d.unread;
    if (activeFilter === 'Pending') return d.status === 'pending';
    return true;
  });

  const doc = INBOX_DOCS.find(d => d.id === selected);

  return (
    <div className="t-splitpane" style={{ display: 'flex', gap: 0, border: `0.5px solid ${T.border}`, borderRadius: 8, overflow: 'hidden', height: 'calc(100vh - 130px)' }}>
      {/* LIST */}
      <div style={{ width: 300, minWidth: 300, borderRight: `0.5px solid ${T.border}`, display: 'flex', flexDirection: 'column', background: '#FAFBFC' }}>
        <div style={{ padding: '10px 12px', borderBottom: `0.5px solid ${T.border}` }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {['All', 'Unread', 'Pending'].map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} style={{
                fontSize: 11, padding: '3px 10px', borderRadius: 5,
                background: activeFilter === f ? T.teal : '#fff',
                color: activeFilter === f ? '#fff' : T.textSecondary,
                border: `0.5px solid ${activeFilter === f ? T.teal : T.border}`,
                cursor: 'pointer', fontFamily: 'Inter,sans-serif',
              }}>{f}</button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filtered.map(d => (
            <div key={d.id} onClick={() => setSelected(d.id)} style={{
              padding: '11px 14px', cursor: 'pointer',
              borderBottom: `0.5px solid ${T.border}`,
              borderLeft: `2.5px solid ${selected === d.id ? T.teal : 'transparent'}`,
              background: selected === d.id ? '#EAF1FA' : d.unread ? '#fff' : '#FAFBFC',
              transition: 'background 0.1s',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <div style={{ width: 28, height: 34, background: T.redLight, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 700, color: T.red, flexShrink: 0 }}>PDF</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    {d.unread && <div style={{ width: 6, height: 6, borderRadius: '50%', background: T.blue, flexShrink: 0 }} />}
                    <div style={{ fontSize: 12, fontWeight: d.unread ? 600 : 500, color: T.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                  </div>
                  <div style={{ fontSize: 11, color: T.textSecondary }}>{d.student} · {d.school}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                    <span style={{ fontSize: 10, color: T.textMuted }}>{d.ts.split('·')[0].trim()}</span>
                    {d.hasPsych && <PsychBadge />}
                    <StatusPill status={d.status} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL */}
      {doc && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: T.cardBg }}>
          <div style={{ padding: '14px 20px', borderBottom: `0.5px solid ${T.border}`, flexShrink: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary, marginBottom: 4 }}>{doc.name}</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: T.textMuted }}>PDF · {doc.size}</span>
              {doc.hasPsych && <PsychBadge />}
              <StatusPill status={doc.status} />
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
            {doc.hasPsych && (
              <div style={{ marginBottom: 14 }}>
                <Callout color="amber">This document contains psychiatric information protected under 42 CFR Part 2. Verify recipient authorization before sharing.</Callout>
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: `0.5px solid ${T.border}`, borderRadius: 6, overflow: 'hidden', marginBottom: 16 }}>
              {[['Student', doc.student], ['School', doc.school], ['Uploaded by', doc.uploader], ['Received', doc.ts], ['File size', doc.size]].map(([l, v], i, arr) => (
                <div key={i} style={{
                  padding: '10px 14px',
                  borderBottom: i < arr.length - 2 ? `0.5px solid ${T.border}` : 'none',
                  borderRight: i % 2 === 0 ? `0.5px solid ${T.border}` : 'none',
                  gridColumn: i === arr.length - 1 && arr.length % 2 !== 0 ? '1/span 2' : 'auto',
                }}>
                  <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 13, color: T.textPrimary }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#F8FAFC', border: `0.5px solid ${T.border}`, borderRadius: 6, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
              <div style={{ width: 40, height: 48, background: T.redLight, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: T.red }}>PDF</div>
              <div style={{ fontSize: 12, color: T.textMuted }}>Document preview — demo mode</div>
            </div>
          </div>
          <div style={{ padding: '12px 20px', borderTop: `0.5px solid ${T.border}`, display: 'flex', gap: 8, background: '#FAFBFC', flexShrink: 0 }}>
            <Btn variant="primary" style={{ fontSize: 12 }}>Mark reviewed</Btn>
            <Btn variant="outline" style={{ fontSize: 12 }}><Icon name="transfer" size={12} color={T.textSecondary} />Forward</Btn>
            <Btn variant="outline" style={{ fontSize: 12 }}><Icon name="download" size={12} color={T.textSecondary} />Download</Btn>
            <Btn variant="ghost" style={{ marginLeft: 'auto', fontSize: 12 }}>Archive</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
