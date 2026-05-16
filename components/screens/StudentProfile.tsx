'use client';
import { useState, useEffect } from 'react';
import { T } from '@/lib/tokens';
import type { Student, Session } from '@/lib/types';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import SectionLabel from '@/components/shared/SectionLabel';
import StatusPill from '@/components/shared/StatusPill';
import TypePill from '@/components/shared/TypePill';
import PsychBadge from '@/components/shared/PsychBadge';
import AttendanceDot from '@/components/shared/AttendanceDot';
import Callout from '@/components/shared/Callout';
import Btn from '@/components/shared/Btn';
import PasskeyGate from '@/components/modals/PasskeyGate';

interface StudentProfileProps {
  student: Student;
  onBack: () => void;
  role: string;
  initialTab?: string;
  onNav: (id: string) => void;
  onViewSession: (session: Session) => void;
}

const severityBorder: Record<string, string> = {
  severe: T.red, moderate: T.amber, managed: T.blue, psychiatric: T.purple,
};

function DocumentsTab({ student }: { student: Student }) {
  const [selected, setSelected] = useState(0);
  const docs = [
    { name: 'Annual Physical Exam 2025', type: 'PDF', size: '2.4 MB', date: 'Mar 5, 2025', status: 'reviewed', hasPsych: false, uploader: 'Dr. Rivera, MD' },
    { name: 'Consent to Treat — Mental Health', type: 'PDF', size: '340 KB', date: 'Jan 14, 2026', status: 'active', hasPsych: true, uploader: 'Parent/Guardian' },
    { name: 'IEP — Academic Accommodations', type: 'PDF', size: '1.1 MB', date: 'Aug 22, 2025', status: 'active', hasPsych: false, uploader: 'Lincoln High School' },
    { name: 'Vision Screening 2025', type: 'PDF', size: '280 KB', date: 'Nov 10, 2025', status: 'reviewed', hasPsych: false, uploader: 'School Nurse' },
  ];
  const doc = docs[selected];
  return (
    <div className="t-splitpane" style={{ display: 'flex', gap: 0, height: 480, border: `0.5px solid ${T.border}`, borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ width: 240, minWidth: 240, borderRight: `0.5px solid ${T.border}`, background: '#FAFBFC', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '10px 12px', borderBottom: `0.5px solid ${T.border}`, fontSize: 10, fontWeight: 600, color: T.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          Documents ({docs.length})
        </div>
        {docs.map((d, i) => (
          <div key={i} onClick={() => setSelected(i)} style={{
            padding: '10px 12px', cursor: 'pointer', borderBottom: `0.5px solid ${T.border}`,
            borderLeft: `2.5px solid ${selected === i ? T.teal : 'transparent'}`,
            background: selected === i ? '#EAF1FA' : 'transparent', transition: 'background 0.1s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
              <div style={{ width: 24, height: 28, background: T.redLight, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 7, fontWeight: 700, color: T.red, flexShrink: 0 }}>PDF</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.textPrimary, lineHeight: 1.3 }}>{d.name}</div>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginLeft: 30 }}>
              <span style={{ fontSize: 10, color: T.textMuted }}>{d.date}</span>
              {d.hasPsych && <PsychBadge />}
              <StatusPill status={d.status} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: T.cardBg }}>
        <div style={{ padding: '14px 18px', borderBottom: `0.5px solid ${T.border}`, flexShrink: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: T.textPrimary, marginBottom: 4 }}>{doc.name}</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: T.textMuted }}>{doc.type} · {doc.size}</span>
            {doc.hasPsych && <PsychBadge />}
            <StatusPill status={doc.status} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: `0.5px solid ${T.border}`, borderRadius: 6, overflow: 'hidden', marginBottom: 16 }}>
            {[['Student', student.name], ['Date', doc.date], ['Uploaded by', doc.uploader], ['File size', doc.size]].map(([l, v], i) => (
              <div key={i} style={{ padding: '10px 14px', borderBottom: i < 2 ? `0.5px solid ${T.border}` : 'none', borderRight: i % 2 === 0 ? `0.5px solid ${T.border}` : 'none' }}>
                <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 13, color: T.textPrimary }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#F8FAFC', border: `0.5px solid ${T.border}`, borderRadius: 6, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
            <div style={{ width: 40, height: 48, background: T.redLight, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: T.red }}>PDF</div>
            <div style={{ fontSize: 12, color: T.textMuted }}>Preview not available in demo</div>
            <Btn variant="outline" style={{ fontSize: 11, padding: '4px 12px' }}>
              <Icon name="download" size={12} color={T.textSecondary} />Download
            </Btn>
          </div>
        </div>
        <div style={{ padding: '10px 18px', borderTop: `0.5px solid ${T.border}`, display: 'flex', gap: 8, background: '#FAFBFC', flexShrink: 0 }}>
          <Btn variant="primary" style={{ fontSize: 12 }}>Mark reviewed</Btn>
          <Btn variant="outline" style={{ fontSize: 12 }}>
            <Icon name="transfer" size={12} color={T.textSecondary} />Request transfer
          </Btn>
          <Btn variant="outline" style={{ fontSize: 12 }}>
            <Icon name="download" size={12} color={T.textSecondary} />Download
          </Btn>
        </div>
      </div>
    </div>
  );
}

function NotesTab({ student }: { student: Student }) {
  const [newNote, setNewNote] = useState('');
  const [saved, setSaved] = useState(false);
  const [notes, setNotes] = useState([
    { date: 'Apr 28, 2026', author: 'Taylor Chesney, RN', body: 'Student expressed increased worry about upcoming exams. Reviewed breathing techniques. Encouraged student to reach out to counselor. Safety plan reviewed — no concerns.' },
    { date: 'Apr 14, 2026', author: 'Taylor Chesney, RN', body: 'No-show for group session. Attempted contact via school admin — student was absent from school that day. Will follow up next session.' },
  ]);
  const handleSave = () => {
    if (!newNote.trim()) return;
    setNotes(n => [{ date: 'May 4, 2026', author: 'Taylor Chesney, RN · Lincoln High School', body: newNote }, ...n]);
    setNewNote('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Card>
        <SectionLabel>Add Note</SectionLabel>
        <textarea
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          placeholder={`Add a clinical note for ${student.name}...`}
          style={{ width: '100%', minHeight: 100, padding: '12px 14px', border: `0.5px solid ${T.border}`, borderRadius: 6, fontSize: 13, color: T.textPrimary, fontFamily: 'Inter,sans-serif', resize: 'vertical', outline: 'none', background: '#FAFCFF', lineHeight: 1.6 }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
          <Btn variant="primary" onClick={handleSave}>
            {saved ? <><Icon name="check" size={13} color="#fff" />Saved</> : 'Save note'}
          </Btn>
          <span style={{ fontSize: 11, color: T.textMuted }}>Logged as Taylor Chesney · Lincoln High School</span>
        </div>
      </Card>
      {notes.map((n, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: T.teal }}>{n.date}</span>
            <span style={{ fontSize: 11, color: T.textMuted }}>{n.author}</span>
          </div>
          <div style={{ fontSize: 13, color: T.textPrimary, lineHeight: 1.7 }}>{n.body}</div>
        </Card>
      ))}
    </div>
  );
}

export default function StudentProfile({ student, onBack, role, initialTab, onNav, onViewSession }: StudentProfileProps) {
  const [activeTab, setActiveTab] = useState(initialTab || 'overview');
  const [medsUnlocked, setMedsUnlocked] = useState(false);
  const [psychUnlocked, setPsychUnlocked] = useState(false);
  const isClinician = role === 'clinician' || role === 'admin';

  useEffect(() => {
    setMedsUnlocked(false);
    setPsychUnlocked(false);
    setActiveTab(initialTab || 'overview');
  }, [student?.id, initialTab]);

  const TABS = [
    { id: 'overview',    label: 'Overview' },
    { id: 'sessions',    label: 'Sessions' },
    { id: 'medications', label: 'Medications', gated: !isClinician },
    { id: 'psychiatric', label: 'Psychiatric',  gated: !isClinician },
    { id: 'documents',   label: 'Documents' },
    { id: 'referrals',   label: 'Referrals' },
    { id: 'notes',       label: 'Notes' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <button onClick={onBack} style={{
        display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
        cursor: 'pointer', color: T.textSecondary, fontSize: 12, fontFamily: 'Inter,sans-serif',
        padding: 0, alignSelf: 'flex-start',
      }}>
        <Icon name="arrowBack" size={13} color={T.textSecondary} />Student Records
      </button>

      {/* HEADER */}
      <div style={{ background: T.cardBg, border: `0.5px solid ${T.border}`, borderRadius: 8, padding: '18px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: T.teal, color: '#fff', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{student.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
              <span style={{ fontSize: 20, fontWeight: 500, color: T.textPrimary }}>{student.name}</span>
              {student.hasPsychRecord && <PsychBadge />}
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[['Grade', student.grade], ['DOB', student.dob], ['Age', `${student.age} yrs`], ['ID', student.id_num], ['School', student.school], ['Provider', student.provider]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', gap: 5 }}>
                  <span style={{ fontSize: 12, color: T.textMuted }}>{l}:</span>
                  <span style={{ fontSize: 12, color: T.textPrimary, fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', borderBottom: `0.5px solid ${T.border}`, background: T.cardBg, borderRadius: '8px 8px 0 0', padding: '0 4px', overflowX: 'auto' }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding: '10px 16px', fontSize: 13, fontWeight: activeTab === tab.id ? 500 : 400,
            color: activeTab === tab.id ? T.textPrimary : T.textSecondary,
            borderBottom: activeTab === tab.id ? `2px solid ${T.teal}` : '2px solid transparent',
            background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
            display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
            opacity: tab.gated && !isClinician ? 0.6 : 1,
          }}>
            {tab.label}
            {tab.gated && !isClinician && <Icon name="lock" size={10} color={T.purple} />}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <SectionLabel>Active Conditions</SectionLabel>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {student.conditions.map((c, i) => (
                  <div key={i} style={{ borderLeft: `3px solid ${severityBorder[c.severity]}`, paddingLeft: 12, paddingTop: 4, paddingBottom: 4, background: c.severity === 'psychiatric' ? T.purpleLight : 'transparent', borderRadius: '0 4px 4px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{c.label}</span>
                      {c.severity === 'psychiatric' && <PsychBadge />}
                    </div>
                    <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 2 }}>{c.detail}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionLabel>Current Medications</SectionLabel>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Medication', 'Dose', 'Frequency', 'Last reviewed'].map(h => (
                      <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {student.medications.map((m, i) => (
                    <tr key={i} style={{ background: m.isPsych ? T.purpleLight : m.status === 'overdue' ? T.amberLight : 'transparent' }}>
                      <td style={{ padding: '8px 0', fontSize: 12, color: T.textPrimary, fontWeight: 500 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{m.name}{m.isPsych && <PsychBadge />}</div>
                      </td>
                      <td style={{ padding: '8px 0', fontSize: 12, color: T.textSecondary }}>{m.dose}</td>
                      <td style={{ padding: '8px 0', fontSize: 12, color: T.textSecondary }}>{m.freq}</td>
                      <td style={{ padding: '8px 0' }}>
                        <span style={{ fontSize: 12, color: m.status === 'overdue' ? '#92400E' : T.textSecondary, fontWeight: m.status === 'overdue' ? 600 : 400 }}>{m.reviewed}{m.status === 'overdue' ? ' ⚠' : ''}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card>
              <SectionLabel>Learning Progress</SectionLabel>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {student.modules.map((m, i) => {
                  const st = m.status === 'complete'
                    ? { bg: T.teal, color: '#fff', border: `1px solid ${T.teal}` }
                    : m.status === 'in-progress'
                    ? { bg: T.amberLight, color: '#92400E', border: '1px solid #FDE68A' }
                    : { bg: 'transparent', color: T.textMuted, border: `1px solid ${T.border}` };
                  return (
                    <div key={i} style={{ fontSize: 11, fontWeight: 500, padding: '4px 10px', borderRadius: 4, background: st.bg, color: st.color, border: st.border, display: 'flex', alignItems: 'center', gap: 4 }}>
                      {m.id}
                      {m.status === 'complete' && <Icon name="check" size={10} color="#fff" />}
                      {m.status === 'in-progress' && <span style={{ fontSize: 9 }}>…</span>}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <SectionLabel>Recent Sessions</SectionLabel>
              {student.sessions.map((s, i) => (
                <div key={i} onClick={() => onViewSession && onViewSession(s)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 6px',
                  borderBottom: i < student.sessions.length - 1 ? `0.5px solid ${T.border}` : 'none',
                  background: s.attendance === 'no-show' ? T.redLight : s.attendance === 'left-early' ? T.amberLight + '80' : 'transparent',
                  borderRadius: 4, cursor: 'pointer', transition: 'filter 0.1s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
                  <span style={{ fontSize: 11, color: T.textMuted, width: 42, flexShrink: 0 }}>{s.date}</span>
                  <span style={{ fontSize: 12, color: T.textPrimary, flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.module}</span>
                  <TypePill label={s.type || ''} color={s.type === 'Group' ? T.blue : T.slate} />
                  <span style={{ fontSize: 11, color: T.textMuted, width: 28, flexShrink: 0 }}>{s.duration}</span>
                  <StatusPill status={s.attendance || ''} />
                </div>
              ))}
            </Card>

            <Card>
              <SectionLabel>Attendance Pattern — Last 8 Sessions</SectionLabel>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'center' }}>
                {student.attendanceDots.map((d, i) => <AttendanceDot key={i} state={d} size={10} />)}
              </div>
              {student.attendanceDots.filter(d => d === 'amber').length >= 2 && (
                <Callout color="amber">{student.attendanceDots.filter(d => d === 'amber').length} of last 8 sessions: left early — flag for clinical review?</Callout>
              )}
              {student.attendanceDots.filter(d => d === 'red').length >= 2 && (
                <Callout color="red">{student.attendanceDots.filter(d => d === 'red').length} no-shows in last 8 sessions — escalation may be needed.</Callout>
              )}
              <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
                {[['teal', 'Attended'], ['amber', 'Left early'], ['red', 'No-show'], ['slate', 'Cancelled']].map(([c, l]) => (
                  <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <AttendanceDot state={c} size={8} />
                    <span style={{ fontSize: 11, color: T.textMuted }}>{l}</span>
                  </div>
                ))}
              </div>
            </Card>

            {student.referrals.length > 0 && (
              <Card>
                <SectionLabel>Active Referrals</SectionLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {student.referrals.map((r, i) => (
                    <div key={i} style={{ border: `0.5px solid ${T.border}`, borderRadius: 6, padding: '10px 12px', background: r.status === 'Active' ? T.blueLight : T.slateLight }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: T.textPrimary }}>{r.to}</span>
                        <StatusPill status={r.status.toLowerCase()} />
                      </div>
                      <div style={{ fontSize: 11, color: T.textSecondary }}>{r.reason} · {r.date}</div>
                      <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>{r.update}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* SESSIONS TAB */}
      {activeTab === 'sessions' && (
        <Card>
          <SectionLabel>All Sessions</SectionLabel>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Date', 'Module', 'Type', 'Duration', 'Attendance'].map(h => (
                  <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '6px 0', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {student.sessions.map((s, i) => (
                <tr key={i}
                  onClick={() => onViewSession && onViewSession(s)}
                  style={{ background: s.attendance === 'no-show' ? T.redLight : s.attendance === 'left-early' ? T.amberLight + '80' : 'transparent', cursor: 'pointer', borderBottom: `0.5px solid ${T.border}` }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
                  <td style={{ padding: '10px 0', fontSize: 12, color: T.textPrimary }}>{s.date}</td>
                  <td style={{ padding: '10px 0', fontSize: 12, color: T.textPrimary }}>{s.module}</td>
                  <td style={{ padding: '10px 0' }}><TypePill label={s.type || ''} color={s.type === 'Group' ? T.blue : T.slate} /></td>
                  <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{s.duration}</td>
                  <td style={{ padding: '10px 0' }}><StatusPill status={s.attendance || ''} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* MEDICATIONS TAB */}
      {activeTab === 'medications' && (
        isClinician ? (
          medsUnlocked ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: T.purpleLight, border: '1px solid #DDD6FE', borderLeft: `3px solid ${T.purple}`, borderRadius: 6, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon name="lock" size={14} color={T.purple} />
                <span style={{ fontSize: 12, color: '#5B21B6' }}>Medication records — access logged. Session expires in 15 minutes.</span>
                <PsychBadge />
              </div>
              <Card>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <SectionLabel>All Medications</SectionLabel>
                  <Btn variant="primary" style={{ fontSize: 12, padding: '5px 12px' }}>
                    <Icon name="plus" size={12} color="#fff" />Add medication
                  </Btn>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      {['Medication', 'Dose', 'Frequency', 'Prescriber', 'Start date', 'Status', 'Last reviewed'].map(h => (
                        <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '6px 0', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}` }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Adderall XR', dose: '10mg', freq: 'Daily AM', prescriber: 'Dr. Kapoor', start: 'Jan 2024', status: 'active', reviewed: 'Mar 2026', isPsych: false },
                      { name: 'Albuterol inhaler', dose: '2 puffs', freq: 'As needed', prescriber: 'Dr. Rivera', start: 'Sep 2022', status: 'active', reviewed: 'Apr 2026', isPsych: false },
                      { name: 'Fluoxetine', dose: '20mg', freq: 'Daily AM', prescriber: 'Dr. Kapoor', start: 'Mar 2025', status: 'overdue', reviewed: 'Jan 2026', isPsych: true },
                      { name: 'Melatonin', dose: '3mg', freq: 'Nightly', prescriber: 'Dr. Rivera', start: 'Nov 2023', status: 'active', reviewed: 'Feb 2026', isPsych: false },
                    ].map((m, i) => (
                      <tr key={i} style={{ borderBottom: `0.5px solid ${T.border}`, background: m.isPsych ? T.purpleLight : m.status === 'overdue' ? T.amberLight : 'transparent' }}>
                        <td style={{ padding: '10px 0', fontSize: 12, fontWeight: 500, color: T.textPrimary }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{m.name}{m.isPsych && <PsychBadge />}</div>
                        </td>
                        <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{m.dose}</td>
                        <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{m.freq}</td>
                        <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{m.prescriber}</td>
                        <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>{m.start}</td>
                        <td style={{ padding: '10px 0' }}><StatusPill status={m.status} /></td>
                        <td style={{ padding: '10px 0', fontSize: 12, color: m.status === 'overdue' ? '#92400E' : T.textSecondary, fontWeight: m.status === 'overdue' ? 600 : 400 }}>{m.reviewed}{m.status === 'overdue' ? ' ⚠' : ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card style={{ borderLeft: `3px solid ${T.purple}`, background: T.purpleLight }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <SectionLabel>Psychiatric Medications</SectionLabel>
                  <PsychBadge />
                </div>
                <div style={{ fontSize: 12, color: '#5B21B6', marginBottom: 12 }}>Records protected under 42 CFR Part 2. Disclosure requires specific written consent.</div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      {['Medication', 'Dose', 'Indication', 'Side effects noted', 'Prescriber'].map(h => (
                        <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.purple, textAlign: 'left', padding: '6px 0', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #DDD6FE' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '10px 0', fontSize: 12, fontWeight: 500, color: T.textPrimary }}>Fluoxetine 20mg</td>
                      <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>Daily AM</td>
                      <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>Generalized Anxiety Disorder</td>
                      <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>Mild insomnia (reported)</td>
                      <td style={{ padding: '10px 0', fontSize: 12, color: T.textSecondary }}>Dr. Kapoor</td>
                    </tr>
                  </tbody>
                </table>
              </Card>
            </div>
          ) : (
            <PasskeyGate label="Medications — Clinician Access Required" onUnlock={() => setMedsUnlocked(true)} />
          )
        ) : (
          <Card style={{ padding: '32px 24px', textAlign: 'center', background: T.purpleLight }}>
            <Icon name="lock" size={24} color={T.purple} />
            <div style={{ fontSize: 14, fontWeight: 500, color: T.purple, marginTop: 12 }}>Access restricted</div>
            <div style={{ fontSize: 12, color: '#5B21B6', marginTop: 6 }}>Medication records require clinician or admin role.</div>
          </Card>
        )
      )}

      {/* PSYCHIATRIC TAB */}
      {activeTab === 'psychiatric' && (
        isClinician ? (
          psychUnlocked ? (
            <div style={{ background: T.purpleLight, borderRadius: 8, padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: '#fff', border: '1px solid #DDD6FE', borderLeft: `3px solid ${T.purple}`, borderRadius: 6, padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <Icon name="lock" size={14} color={T.purple} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.purple, marginBottom: 3 }}>Psychiatric Records — Restricted Access</div>
                  <div style={{ fontSize: 12, color: '#5B21B6', lineHeight: 1.6 }}>This section contains psychiatric records protected under 42 CFR Part 2. Access is restricted and fully logged. Unauthorized disclosure is prohibited by federal law.</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { title: 'Diagnoses', rows: [{ label: 'F41.1 — Generalized Anxiety Disorder', meta: 'Confirmed Mar 2025 · Active' }, { label: 'F90.0 — ADHD, predominantly inattentive', meta: 'Confirmed Jan 2024 · Active' }] },
                  { title: 'Treatment Plan', rows: [{ label: 'Goal: Reduce anxiety episodes to < 2/week', meta: 'Target: Jun 2026' }, { label: 'Intervention: CBT + school-based support', meta: 'Ongoing · Dr. Kapoor' }, { label: 'Next review', meta: 'Jun 15, 2026' }] },
                  { title: 'Crisis History', rows: [{ label: 'No crisis events on record', meta: '' }] },
                  { title: 'Consent Status', rows: [{ label: 'Parent/guardian consent', meta: 'On file — signed Jan 14, 2026' }, { label: 'Student assent (age 16)', meta: 'On file — signed Jan 14, 2026' }, { label: 'Receiving providers authorized', meta: 'Dr. Kapoor, Dr. Rivera' }] },
                ].map((section, i) => (
                  <div key={i} style={{ background: '#fff', borderRadius: 6, padding: '14px 16px', border: '0.5px solid #DDD6FE' }}>
                    <SectionLabel>{section.title}</SectionLabel>
                    {section.rows.map((row, j) => (
                      <div key={j} style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{row.label}</div>
                        {row.meta && <div style={{ fontSize: 11, color: T.textSecondary, marginTop: 2 }}>{row.meta}</div>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{ background: '#fff', borderRadius: 6, padding: '14px 16px', border: '0.5px solid #DDD6FE' }}>
                <SectionLabel>Therapeutic Notes</SectionLabel>
                {[
                  { date: 'Apr 28, 2026', note: 'Student reports increased anxiety ahead of standardized testing. CBT grounding techniques reviewed. Safety plan current.', author: 'Dr. Kapoor, MD' },
                  { date: 'Mar 15, 2026', note: 'Medication check-in: Fluoxetine tolerated well, mild insomnia persists. Dose maintained. Follow-up in 6 weeks.', author: 'Dr. Kapoor, MD' },
                  { date: 'Feb 10, 2026', note: 'Initial psychiatric evaluation. Diagnosed GAD F41.1. Fluoxetine 20mg initiated. CBT referral placed.', author: 'Dr. Kapoor, MD' },
                ].map((n, i) => (
                  <div key={i} style={{ borderBottom: i < 2 ? '0.5px solid #EDE9FE' : 'none', paddingBottom: 12, marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: T.purple, fontWeight: 600 }}>{n.date}</span>
                      <span style={{ fontSize: 11, color: T.textMuted }}>{n.author}</span>
                    </div>
                    <div style={{ fontSize: 12, color: T.textPrimary, lineHeight: 1.6 }}>{n.note}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <PasskeyGate label="Psychiatric Records — 42 CFR Part 2 Protected" onUnlock={() => setPsychUnlocked(true)} />
          )
        ) : (
          <Card style={{ padding: '32px 24px', textAlign: 'center', background: T.purpleLight }}>
            <Icon name="lock" size={24} color={T.purple} />
            <div style={{ fontSize: 14, fontWeight: 500, color: T.purple, marginTop: 12 }}>Access restricted</div>
            <div style={{ fontSize: 12, color: '#5B21B6', marginTop: 6 }}>Psychiatric records require clinician or admin role.</div>
          </Card>
        )
      )}

      {/* DOCUMENTS TAB */}
      {activeTab === 'documents' && <DocumentsTab student={student} />}

      {/* REFERRALS TAB */}
      {activeTab === 'referrals' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Btn variant="primary" style={{ fontSize: 12 }}><Icon name="plus" size={12} color="#fff" />New referral</Btn>
          </div>
          {student.referrals.length > 0 ? student.referrals.map((r, i) => (
            <Card key={i}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.textPrimary }}>{r.to}</div>
                  <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 2 }}>{r.reason}</div>
                </div>
                <StatusPill status={r.status.toLowerCase()} />
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                <div><div style={{ fontSize: 10, color: T.textMuted }}>Referred</div><div style={{ fontSize: 12, color: T.textPrimary }}>{r.date}</div></div>
                <div><div style={{ fontSize: 10, color: T.textMuted }}>Last update</div><div style={{ fontSize: 12, color: T.textPrimary }}>{r.update}</div></div>
              </div>
            </Card>
          )) : (
            <Card style={{ textAlign: 'center', padding: '32px', color: T.textMuted, fontSize: 13 }}>No referrals on file</Card>
          )}
        </div>
      )}

      {/* NOTES TAB */}
      {activeTab === 'notes' && <NotesTab student={student} />}

      {/* BOTTOM BAR */}
      <div style={{ position: 'sticky', bottom: 0, background: T.cardBg, borderTop: `0.5px solid ${T.border}`, marginTop: 8, padding: '12px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Btn variant="primary"><Icon name="notepad" size={13} color="#fff" />Log a visit</Btn>
        <Btn variant="outline"><Icon name="submit" size={13} color={T.textSecondary} />Submit referral</Btn>
        <Btn variant="outline">Message care team</Btn>
        <button style={{ marginLeft: 'auto', fontSize: 12, color: T.teal, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }} onClick={() => setActiveTab('notes')}>Add note →</button>
      </div>
    </div>
  );
}
