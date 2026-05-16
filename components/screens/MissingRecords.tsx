import { T } from '@/lib/tokens';
import Card from '@/components/shared/Card';

const MISSING_ROWS = [
  { student: 'Devon Carter', school: 'Lincoln High', doc: 'Annual Physical Exam', due: 'Sep 1, 2026', urgent: false },
  { student: 'Yemi Adebayo', school: 'Eastwood Elementary', doc: 'Immunization update — Tdap', due: 'May 15, 2026', urgent: true },
  { student: 'Priya Singh', school: 'Ridgeline Middle', doc: 'Emergency contact form', due: 'May 10, 2026', urgent: true },
  { student: 'Theo Vasquez', school: 'Westview Middle', doc: 'Vision screening 2025–26', due: 'Jun 1, 2026', urgent: false },
];

export default function MissingRecords() {
  return (
    <Card noPad>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#F8FAFB' }}>
            {['Student', 'School', 'Missing document', 'Due date', 'Action'].map(h => (
              <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '10px 16px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MISSING_ROWS.map((r, i) => (
            <tr key={i} style={{ background: r.urgent ? T.redLight : 'transparent', borderBottom: `0.5px solid ${T.border}` }}>
              <td style={{ padding: '11px 16px', fontSize: 13, fontWeight: 500, color: T.textPrimary }}>{r.student}</td>
              <td style={{ padding: '11px 16px', fontSize: 12, color: T.textSecondary }}>{r.school}</td>
              <td style={{ padding: '11px 16px', fontSize: 12, color: T.textPrimary }}>{r.doc}</td>
              <td style={{ padding: '11px 16px', fontSize: 12, color: r.urgent ? '#991B1B' : T.textSecondary, fontWeight: r.urgent ? 600 : 400 }}>{r.due}{r.urgent ? ' ⚠' : ''}</td>
              <td style={{ padding: '11px 16px' }}>
                <button style={{ fontSize: 11, padding: '3px 10px', borderRadius: 4, border: `0.5px solid ${T.border}`, background: '#fff', cursor: 'pointer', color: T.teal, fontFamily: 'Inter,sans-serif', fontWeight: 500 }}>Request</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
