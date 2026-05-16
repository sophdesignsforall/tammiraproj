import { T } from '@/lib/tokens';

interface StatusPillProps {
  status: string;
}

export default function StatusPill({ status }: StatusPillProps) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    complete:    { bg: T.greenLight,  color: '#166534',  label: 'Complete' },
    active:      { bg: T.tealLight,   color: '#1E4A8C',  label: 'Active' },
    attended:    { bg: T.greenLight,  color: '#166534',  label: 'Attended' },
    upcoming:    { bg: T.blueLight,   color: '#1E4A8C',  label: 'Upcoming' },
    pending:     { bg: T.amberLight,  color: '#92400E',  label: 'Pending' },
    'follow-up': { bg: T.amberLight,  color: '#92400E',  label: 'Follow-up' },
    'left-early':{ bg: T.amberLight,  color: '#92400E',  label: 'Left early' },
    urgent:      { bg: T.redLight,    color: '#991B1B',  label: 'Urgent' },
    overdue:     { bg: T.redLight,    color: '#991B1B',  label: 'Overdue' },
    'no-show':   { bg: T.redLight,    color: '#991B1B',  label: 'No-show' },
    transferred: { bg: T.blueLight,   color: '#1E4A8C',  label: 'Transferred' },
    sent:        { bg: T.blueLight,   color: '#1E4A8C',  label: 'Sent' },
    archived:    { bg: '#F1F5F9',     color: '#404040',  label: 'Archived' },
    closed:      { bg: '#F1F5F9',     color: '#404040',  label: 'Closed' },
    psychiatric: { bg: T.purpleLight, color: '#5B21B6',  label: 'Psychiatric' },
    live:        { bg: T.greenLight,  color: '#166534',  label: 'Live Now' },
    expiring:    { bg: T.amberLight,  color: '#92400E',  label: 'Expiring' },
    expired:     { bg: T.redLight,    color: '#991B1B',  label: 'Expired' },
    reviewed:    { bg: T.greenLight,  color: '#166534',  label: 'Reviewed' },
  };
  const key = status?.toLowerCase() || '';
  const s = map[key] || { bg: '#F1F5F9', color: '#404040', label: status };

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 4,
      whiteSpace: 'nowrap',
    }}>
      {key === 'live' && (
        <span style={{
          width: 6, height: 6, borderRadius: '50%', background: T.green,
          boxShadow: `0 0 0 2px ${T.greenLight}`, display: 'inline-block',
          animation: 'livePulse 1.5s ease-in-out infinite',
        }} />
      )}
      {s.label}
    </span>
  );
}
