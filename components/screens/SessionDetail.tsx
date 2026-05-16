'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import type { Session } from '@/lib/types';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import TypePill from '@/components/shared/TypePill';
import PsychBadge from '@/components/shared/PsychBadge';
import Callout from '@/components/shared/Callout';
import Btn from '@/components/shared/Btn';

interface SessionDetailProps {
  session: Session | null;
  onBack: () => void;
  onViewStudent: (id: string, tab?: string) => void;
  role: string;
}

export default function SessionDetail({ session, onBack, onViewStudent, role }: SessionDetailProps) {
  const [activeTab, setActiveTab] = useState('notes');
  const [notes, setNotes] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [markedComplete, setMarkedComplete] = useState(false);
  const [flagged, setFlagged] = useState(false);

  const handleSave = () => {
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const isBilling = role === 'billing' || role === 'admin';
  const actualDuration = 9, plannedDuration = 15;
  const durationRatio = actualDuration / plannedDuration;
  const hasNotes = notes.trim().length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <button onClick={onBack} style={{
          display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
          cursor: 'pointer', color: T.textSecondary, fontSize: 12, fontFamily: 'Inter,sans-serif',
          padding: '0 0 8px 0',
        }}>
          <Icon name="arrowBack" size={13} color={T.textSecondary} /> Session log
        </button>
        <div style={{ fontSize: 18, fontWeight: 500, color: T.textPrimary, marginBottom: 8 }}>
          {session?.module || '1.1: Who Am I? (Self-Identity)'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <TypePill label="Private Group" color={T.blue} />
          <TypePill label="Family" color={T.slate} />
          <TypePill label="Ages 10–12" color={T.slate} />
          <span style={{ fontSize: 12, color: T.textSecondary }}>Mon Mar 9, 2026 · 3:05 PM</span>
          <span style={{
            fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4,
            background: durationRatio < 0.8 ? T.amberLight : T.tealLight,
            color: durationRatio < 0.8 ? '#92400E' : '#1E4A8C',
          }}>9 min actual</span>
          {markedComplete && <StatusPill status="complete" />}
          {flagged && <span style={{
            fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4,
            background: T.amberLight, color: '#92400E',
          }}>⚑ Flagged for review</span>}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {/* Timeline */}
        <Card>
          <SectionLabel>Session Timeline</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
            {[
              ['Scheduled', 'Mon Mar 9, 2026 · 3:05 PM', true],
              ['Actual start', '3:00 PM', false],
              ['Actual end', '3:09 PM', false],
              ['Planned duration', '15 min', false],
              ['Actual duration', '9 min', false],
            ].map(([l, v, full], i) => (
              <div key={i} style={{
                padding: '10px 0',
                borderBottom: i < 4 ? `0.5px solid ${T.border}` : 'none',
                gridColumn: full ? '1/span 2' : 'auto',
              }}>
                <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{l as string}</div>
                <div style={{ fontSize: 13, color: T.textPrimary, fontWeight: l === 'Actual duration' ? 600 : 400 }}>{v as string}</div>
              </div>
            ))}
          </div>
          {durationRatio < 0.8 && (
            <div style={{ marginTop: 12 }}>
              <Callout color="amber">Session ended {Math.round((1 - durationRatio) * 100)}% early — add a clinical note explaining the early close.</Callout>
            </div>
          )}
        </Card>

        {/* Attendance */}
        <Card>
          <SectionLabel>Attendance</SectionLabel>
          <div style={{ background: T.slateLight, borderRadius: 6, padding: '10px 12px', marginBottom: 12, border: `0.5px solid ${T.border}` }}>
            <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Provider</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[['Admin nurse', 'Taylor Chesney', '@drtaylorchesney'], ['Co-admin', 'Linh Nguyen', '@linhnguyen']].map(([r, n, h]) => (
                <div key={r} style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                  <span style={{ fontSize: 11, color: T.textMuted, width: 72, flexShrink: 0 }}>{r}</span>
                  <span style={{ fontSize: 12, color: T.textPrimary, fontWeight: 500 }}>{n}</span>
                  <span style={{ fontSize: 11, color: T.textMuted }}>{h}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
                {[['Join', '3:00 PM'], ['Leave', '3:09 PM'], ['Duration', '9 min']].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 10, color: T.textMuted }}>{l}</div>
                    <div style={{ fontSize: 12, color: T.textPrimary, fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Students</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Name', 'Join', 'Leave', 'Duration', 'Status'].map(h => (
                  <th key={h} style={{
                    fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left',
                    padding: '4px 0', textTransform: 'uppercase', letterSpacing: '0.05em',
                    borderBottom: `0.5px solid ${T.border}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Linh Nguyen', join: '3:00 PM', leave: '3:08 PM', dur: '8 min', status: 'attended' },
                { name: 'Marcus T.', join: '3:01 PM', leave: '3:07 PM', dur: '6 min', status: 'left-early' },
              ].map((r, i) => (
                <tr key={i} style={{
                  background: r.status === 'no-show' ? T.redLight : r.status === 'left-early' ? T.amberLight + '80' : 'transparent',
                }}>
                  <td style={{ fontSize: 12, color: T.textPrimary, fontWeight: 500, padding: '8px 0' }}>{r.name}</td>
                  <td style={{ fontSize: 11, color: T.textSecondary, padding: '8px 0' }}>{r.join}</td>
                  <td style={{ fontSize: 11, color: T.textSecondary, padding: '8px 0' }}>{r.leave}</td>
                  <td style={{ fontSize: 11, color: T.textSecondary, padding: '8px 0' }}>{r.dur}</td>
                  <td style={{ padding: '8px 0' }}><StatusPill status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 10 }}>
            <Callout color="amber">Student left 1 min before session end — note if clinically relevant.</Callout>
          </div>
        </Card>

        {/* Notes & Transcript */}
        <Card style={{ gridColumn: '1/span 2' }}>
          <SectionLabel>Session Notes & Transcript</SectionLabel>
          <div style={{ display: 'flex', gap: 0, borderBottom: `0.5px solid ${T.border}`, marginBottom: 16 }}>
            {['notes', 'transcript'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '8px 16px', fontSize: 13, fontWeight: activeTab === tab ? 500 : 400,
                color: activeTab === tab ? T.textPrimary : T.textSecondary,
                borderBottom: activeTab === tab ? `2px solid ${T.teal}` : '2px solid transparent',
                background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
              }}>{tab === 'notes' ? 'Notes' : 'Transcript'}</button>
            ))}
          </div>
          {activeTab === 'notes' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {!hasNotes && <Callout color="red">Documentation incomplete — required for billing and clinical record.</Callout>}
              {hasNotes && noteSaved && <Callout color="teal">Notes saved successfully.</Callout>}
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Add clinical notes for this session..."
                style={{
                  width: '100%', minHeight: 120, padding: '12px 14px',
                  border: `0.5px solid ${T.border}`, borderRadius: 6, fontSize: 13,
                  color: T.textPrimary, fontFamily: 'Inter,sans-serif', resize: 'vertical',
                  outline: 'none', background: '#FAFCFF', lineHeight: 1.6,
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Btn variant="primary" onClick={handleSave}>
                  {noteSaved ? <><Icon name="check" size={13} color="#fff" />Saved</> : 'Save notes'}
                </Btn>
                <span style={{ fontSize: 11, color: T.textMuted }}>
                  {noteSaved ? 'Saved just now' : 'Last saved: not yet saved'}
                </span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 0', gap: 10 }}>
              <div style={{ fontSize: 13, color: T.textMuted }}>No transcript available for this session</div>
              <Btn variant="outline">Upload transcript</Btn>
            </div>
          )}
        </Card>

        {/* Billing */}
        {isBilling ? (
          <Card style={{ gridColumn: '1/span 2', borderLeft: `3px solid ${T.purple}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <SectionLabel>Billing Information</SectionLabel>
              <PsychBadge />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
              {[['Billable code','H2027'],['POS','10'],['Unit of time','15 min'],['Total units','1'],['Actual duration','9 min'],['Billable amount','$8.04'],['Fee schedule rate','$8.04'],['Status','Pending submission']].map(([l,v],i) => (
                <div key={i}>
                  <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 13, color: T.textPrimary, fontWeight: l === 'Billable amount' || l === 'Status' ? 600 : 400 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: `0.5px solid ${T.border}` }}>
              <div style={{ fontSize: 11, color: T.textMuted }}>Modifiers: <span style={{ color: T.textPrimary, fontWeight: 500 }}>U4, HQ, 95</span></div>
            </div>
          </Card>
        ) : (
          <Card style={{ gridColumn: '1/span 2', background: T.slateLight }}>
            <div style={{ fontSize: 13, color: T.textMuted }}>
              <strong style={{ color: T.textSecondary }}>Billing information</strong> — contact your billing coordinator to view billing data for this session.
            </div>
          </Card>
        )}
      </div>

      {/* STICKY BOTTOM BAR */}
      <div style={{
        position: 'sticky', bottom: 0, background: T.cardBg,
        borderTop: `0.5px solid ${T.border}`, marginTop: 8,
        padding: '12px 0', display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <Btn variant="primary" onClick={handleSave}>Save notes</Btn>
        <Btn variant="outline" onClick={() => setMarkedComplete(true)}>
          {markedComplete ? '✓ Complete' : 'Mark complete'}
        </Btn>
        <Btn variant="amber" onClick={() => setFlagged(f => !f)}>
          {flagged ? 'Remove flag' : 'Flag for review'}
        </Btn>
        <button
          onClick={() => onViewStudent('st1')}
          style={{ marginLeft: 'auto', fontSize: 12, color: T.teal, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}
        >
          View student record →
        </button>
      </div>
    </div>
  );
}
