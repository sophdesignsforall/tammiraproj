'use client';
import { useState } from 'react';
import { T } from '@/lib/tokens';
import { ATTENDANCE_FLAGS } from '@/lib/data';
import Card from '@/components/shared/Card';
import AttendanceDot from '@/components/shared/AttendanceDot';

interface AttendanceFlagsProps {
  onViewStudent: (id: string) => void;
}

export default function AttendanceFlags({ onViewStudent }: AttendanceFlagsProps) {
  const [dateRange, setDateRange] = useState('30');
  const sorted = [...ATTENDANCE_FLAGS].sort((a, b) => (a.patternType === 'red' ? 0 : 1) - (b.patternType === 'red' ? 0 : 1));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="t-toolbar-header" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 160, fontSize: 18, fontWeight: 600, color: T.textPrimary, fontFamily: "'DM Sans','Inter',sans-serif", letterSpacing: '-0.2px' }}>Attendance Flags</div>
        <div className="t-period-group" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: T.textSecondary }}>Period:</span>
          {['7', '30', '90'].map(d => (
            <button key={d} onClick={() => setDateRange(d)} style={{
              fontSize: 12, padding: '6px 14px', borderRadius: 6,
              background: dateRange === d ? T.teal : '#fff',
              color: dateRange === d ? '#fff' : T.textSecondary,
              border: `0.5px solid ${dateRange === d ? T.teal : T.border}`,
              cursor: 'pointer', fontFamily: 'Inter,sans-serif', whiteSpace: 'nowrap',
            }}>Last {d}d</button>
          ))}
        </div>
      </div>

      <div className="t-stat-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
        {[
          { label: 'Students with flags', value: '8', accent: null },
          { label: 'No-shows this week', value: '4', accent: T.red },
          { label: 'Left early 2+ times', value: '3', accent: T.amber },
        ].map((s, i) => (
          <div key={i} style={{
            background: s.accent === T.red ? T.redLight : s.accent === T.amber ? T.amberLight : T.cardBg,
            border: `0.5px solid ${s.accent === T.red ? '#FECACA' : s.accent === T.amber ? '#FDE68A' : T.border}`,
            borderRadius: 8, padding: '16px 18px',
          }}>
            <div style={{ fontSize: 11, color: T.textSecondary, fontWeight: 500, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 500, color: s.accent || T.textPrimary, lineHeight: 1 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <Card noPad>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F8FAFB' }}>
              {['Student', 'School', 'Pattern', 'Sessions flagged', 'Last session', 'Trend', 'Actions'].map(h => (
                <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '10px 16px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}`, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((f, i) => (
              <tr key={i}
                style={{ background: f.patternType === 'red' ? '#FFF8F8' : 'transparent', cursor: 'pointer', borderBottom: `0.5px solid ${T.border}`, transition: 'filter 0.1s' }}
                onClick={() => onViewStudent(f.studentId)}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.filter = 'brightness(0.97)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.filter = 'none'}>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 26, height: 26, borderRadius: '50%', background: T.teal, color: '#fff', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {f.student.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <span style={{ fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{f.student}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: T.textSecondary }}>{f.school}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4, background: f.patternType === 'red' ? T.redLight : T.amberLight, color: f.patternType === 'red' ? '#991B1B' : '#92400E' }}>{f.pattern}</span>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: T.textPrimary, fontWeight: 500 }}>{f.sessions}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: T.textSecondary }}>{f.last}</td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    {f.trend.map((d, j) => <AttendanceDot key={j} state={d} size={8} />)}
                  </div>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                    <button onClick={() => onViewStudent(f.studentId)} style={{ fontSize: 11, padding: '3px 9px', borderRadius: 4, border: `0.5px solid ${T.border}`, background: '#fff', cursor: 'pointer', color: T.textSecondary, fontFamily: 'Inter,sans-serif' }}>View record</button>
                    <button style={{ fontSize: 11, padding: '3px 9px', borderRadius: 4, border: `0.5px solid ${T.border}`, background: '#fff', cursor: 'pointer', color: T.textSecondary, fontFamily: 'Inter,sans-serif' }}>Follow-up</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
