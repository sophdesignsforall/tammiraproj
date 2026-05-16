import { T } from '@/lib/tokens';
import Icon from '@/components/Icon';
import Card from '@/components/shared/Card';

const AUDIT_ROWS = [
  { ts: 'May 4, 2026 · 10:22 AM', user: 'Taylor Chesney', role: 'RN', action: 'VIEW',     record: 'Marcus T. #4421', inst: 'Lincoln High' },
  { ts: 'May 4, 2026 · 9:58 AM',  user: 'Taylor Chesney', role: 'RN', action: 'VIEW',     record: 'Linh N. #3887',   inst: 'Lincoln High' },
  { ts: 'May 3, 2026 · 4:55 PM',  user: 'Dr. Kapoor',     role: 'MD', action: 'EDIT',     record: 'Marcus T. #4421', inst: 'Tammira Clinic' },
  { ts: 'May 3, 2026 · 2:11 PM',  user: 'Taylor Chesney', role: 'RN', action: 'SHARE',    record: 'Marcus T. #4421', inst: 'Lincoln High' },
  { ts: 'May 2, 2026 · 9:41 AM',  user: 'J. Carter',      role: 'RN', action: 'DOWNLOAD', record: 'Devon C. #4512',  inst: 'Lincoln High' },
  { ts: 'May 1, 2026 · 3:07 PM',  user: 'Dr. Rivera',     role: 'MD', action: 'VIEW',     record: 'Linh N. #3887',   inst: 'Tammira Clinic' },
];

const ACTION_COLORS: Record<string, string> = {
  VIEW: T.blue, EDIT: T.purple, SHARE: T.teal, DOWNLOAD: T.amber, DELETE: T.red,
};

export default function AuditLog() {
  return (
    <Card noPad>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#F8FAFB' }}>
            {['Timestamp', 'User', 'Role', 'Action', 'Record', 'Institution'].map(h => (
              <th key={h} style={{ fontSize: 10, fontWeight: 600, color: T.textMuted, textAlign: 'left', padding: '10px 16px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `0.5px solid ${T.border}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {AUDIT_ROWS.map((r, i) => {
            const ac = ACTION_COLORS[r.action] || T.blue;
            return (
              <tr key={i} style={{ borderBottom: `0.5px solid ${T.border}` }}>
                <td style={{ padding: '10px 16px', fontSize: 11, color: T.textMuted, whiteSpace: 'nowrap' }}>{r.ts}</td>
                <td style={{ padding: '10px 16px', fontSize: 12, fontWeight: 500, color: T.textPrimary }}>{r.user}</td>
                <td style={{ padding: '10px 16px', fontSize: 11, color: T.textMuted }}>{r.role}</td>
                <td style={{ padding: '10px 16px' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 4, background: ac + '20', color: ac }}>{r.action}</span>
                </td>
                <td style={{ padding: '10px 16px', fontSize: 12, color: T.textSecondary }}>{r.record}</td>
                <td style={{ padding: '10px 16px', fontSize: 12, color: T.textMuted }}>{r.inst}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 11, color: T.textMuted, textAlign: 'center', padding: '12px', borderTop: `0.5px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <Icon name="shield" size={11} color={T.textMuted} />Audit records cannot be modified or deleted. Retained per HIPAA §164.312(b).
      </div>
    </Card>
  );
}
