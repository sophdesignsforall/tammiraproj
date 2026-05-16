'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';
import StatusPill from '@/components/shared/StatusPill';
import PsychBadge from '@/components/shared/PsychBadge';

interface StudentRecordsProps {
  onViewStudent: (id: string) => void;
}

const ALL_STUDENTS = [
  { id: 'st1', name: 'Marcus Thompson',  initials: 'MT', grade: 'Grade 9',  school: 'Lincoln High School',     id_num: '#4421', hasPsych: true,  lastSession: 'Apr 28', status: 'active' },
  { id: 'st2', name: 'Linh Nguyen',      initials: 'LN', grade: 'Grade 8',  school: 'Westview Middle School',   id_num: '#3887', hasPsych: false, lastSession: 'Apr 28', status: 'active' },
  { id: 'st3', name: 'Devon Carter',     initials: 'DC', grade: 'Grade 10', school: 'Lincoln High School',     id_num: '#4512', hasPsych: true,  lastSession: 'Apr 21', status: 'active' },
  { id: 'st4', name: 'Yemi Adebayo',     initials: 'YA', grade: 'Grade 4',  school: 'Eastwood Elementary',    id_num: '#2201', hasPsych: false, lastSession: 'Apr 14', status: 'active' },
  { id: 'st5', name: 'Priya Singh',      initials: 'PS', grade: 'Grade 7',  school: 'Ridgeline Middle',        id_num: '#3312', hasPsych: false, lastSession: 'Apr 7',  status: 'active' },
  { id: 'st6', name: 'Theo Vasquez',     initials: 'TV', grade: 'Grade 8',  school: 'Westview Middle School',   id_num: '#3944', hasPsych: false, lastSession: 'Apr 28', status: 'active' },
  { id: 'st7', name: 'Jordan Kim',       initials: 'JK', grade: 'Grade 11', school: 'Lincoln High School',     id_num: '#5502', hasPsych: false, lastSession: 'Apr 21', status: 'active' },
  { id: 'st8', name: 'Sofia Reyes',      initials: 'SR', grade: 'Grade 3',  school: 'Eastwood Elementary',    id_num: '#2108', hasPsych: false, lastSession: 'Apr 14', status: 'active' },
  { id: 'st9', name: 'Akansha Thomas',   initials: 'AT', grade: 'Grade 10', school: 'Lincoln High School',     id_num: '#4678', hasPsych: true,  lastSession: 'May 4',  status: 'active' },
];

export default function StudentRecords({ onViewStudent }: StudentRecordsProps) {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();
  const filtered = q
    ? ALL_STUDENTS.filter(s => s.name.toLowerCase().includes(q) || s.id_num.includes(q) || s.school.toLowerCase().includes(q))
    : ALL_STUDENTS;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
            <Icon name="search" size={13} color={T.textMuted} />
          </span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search students, ID, school..."
            style={{ width: '100%', padding: '7px 10px 7px 32px', border: `0.5px solid ${T.border}`, borderRadius: 6, fontSize: 13, color: T.textPrimary, fontFamily: 'Inter,sans-serif', outline: 'none', background: '#fff' }}
          />
        </div>
        <span style={{ fontSize: 12, color: T.textMuted }}>{filtered.length} students</span>
      </div>

      <Card noPad>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8FAFB' }}>
              {['Student', 'Grade', 'School', 'ID', 'Psychiatric record', 'Last session', 'Status', ''].map(h => (
                <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '10px 16px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}`, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}
                onClick={() => onViewStudent(s.id)}
                style={{ cursor: 'pointer', borderBottom: `0.5px solid ${T.border}`, transition: 'filter 0.1s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#F8FAFB'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                <td style={{ padding: '11px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: T.teal, color: '#fff', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.initials}</div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: T.textPrimary }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ padding: '11px 16px', fontSize: 12, color: T.textSecondary }}>{s.grade}</td>
                <td style={{ padding: '11px 16px', fontSize: 12, color: T.textSecondary }}>{s.school}</td>
                <td style={{ padding: '11px 16px', fontSize: 12, color: T.textMuted }}>{s.id_num}</td>
                <td style={{ padding: '11px 16px' }}>{s.hasPsych ? <PsychBadge /> : <span style={{ fontSize: 11, color: T.textMuted }}>—</span>}</td>
                <td style={{ padding: '11px 16px', fontSize: 12, color: T.textSecondary }}>{s.lastSession}</td>
                <td style={{ padding: '11px 16px' }}><StatusPill status={s.status} /></td>
                <td style={{ padding: '11px 16px' }}>
                  <button onClick={e => { e.stopPropagation(); onViewStudent(s.id); }} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 4, border: `0.5px solid ${T.border}`, background: '#fff', cursor: 'pointer', color: T.teal, fontFamily: 'Inter,sans-serif', fontWeight: 500 }}>
                    View profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
