'use client';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
}

export default function Icon({ name, size = 14, color = 'currentColor', className = '' }: IconProps) {
  const s = size;
  const icons: Record<string, React.ReactNode> = {
    dashboard:    <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1" stroke={color} strokeWidth="1.3"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1" stroke={color} strokeWidth="1.3"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1" stroke={color} strokeWidth="1.3"/><rect x="9" y="9" width="5.5" height="5.5" rx="1" stroke={color} strokeWidth="1.3"/></svg>,
    alert:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 2L1.5 13.5h13L8 2z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M8 6.5v3" stroke={color} strokeWidth="1.4" strokeLinecap="round"/><circle cx="8" cy="11.5" r="0.7" fill={color}/></svg>,
    calendar:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="11" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M5 2v2M11 2v2M2 7h12" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    users:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5.5" r="2.5" stroke={color} strokeWidth="1.3"/><path d="M1 13.5c0-2.76 2.24-5 5-5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M11 13.5c0-2.76-2.24-5-5-5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><circle cx="11.5" cy="5.5" r="2" stroke={color} strokeWidth="1.3"/><path d="M14 13.5c0-2.2-1.12-4-2.5-4" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    person:       <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="3" stroke={color} strokeWidth="1.3"/><path d="M2 14c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    clipboard:    <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M5.5 2H3a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V3a1 1 0 00-1-1h-2.5" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><rect x="5.5" y="1" width="5" height="2.5" rx="1" stroke={color} strokeWidth="1.3"/><path d="M5 7.5h6M5 10h4" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    pill:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="2" y="7" width="12" height="3" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M8 7v3" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    brain:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 3c-2.5 0-4.5 1.8-4.5 4s1.5 3.5 3.5 4v2h2v-2c2-.5 3.5-1.8 3.5-4 0-2.2-2-4-4.5-4z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M5.5 7c.5-.5 1.5-.5 2 0M8.5 7c.5-.5 1.5-.5 2 0" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    progress:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M2 8h3M6.5 5h3M10 8h3" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><circle cx="4.5" cy="8" r="1.5" stroke={color} strokeWidth="1.2"/><circle cx="8" cy="5" r="1.5" stroke={color} strokeWidth="1.2"/><circle cx="11.5" cy="8" r="1.5" stroke={color} strokeWidth="1.2"/></svg>,
    video:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1" y="3.5" width="10" height="9" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M11 7l4-2v6l-4-2V7z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/></svg>,
    pulse:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M1 8h3l2-4.5L8 12l2-5.5L11.5 8H15" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    log:          <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="2" y="1.5" width="12" height="13" rx="1" stroke={color} strokeWidth="1.3"/><path d="M5 5.5h6M5 8h6M5 10.5h4" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    flag:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M3.5 1.5v13" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M3.5 3h8.5l-2 3.5 2 3H3.5" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/></svg>,
    inbox:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1.5" y="2" width="13" height="12" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M1.5 9.5h3.5l1.5 2h3l1.5-2h3.5" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/></svg>,
    transfer:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M2 5h9M9 2.5l3 2.5-3 2.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 11H5M7 8.5L4 11l3 2.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    consent:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M3 2h7l3 3v9H3V2z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M10 2v3h3" stroke={color} strokeWidth="1.3"/><path d="M5.5 8.5l1.5 1.5 3-3" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    archive:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1.5" y="2" width="13" height="3" rx="1" stroke={color} strokeWidth="1.3"/><path d="M2.5 5v8.5h11V5" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 8.5h4" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    referral:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.5" stroke={color} strokeWidth="1.3"/><path d="M8 5.5V8l2 2" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M10.5 2.5l1.5 1-1 1" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    submit:       <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M2 8h10M9 5l3 3-3 3" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 3H2.5A1.5 1.5 0 001 4.5v7A1.5 1.5 0 002.5 13H13a1.5 1.5 0 001.5-1.5V4.5A1.5 1.5 0 0013 3H11" stroke={color} strokeWidth="1.2" strokeLinejoin="round"/></svg>,
    history:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M2.5 8a5.5 5.5 0 1010 0 5.5 5.5 0 00-10 0z" stroke={color} strokeWidth="1.3"/><path d="M8 5.5V8l2 1.5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M2.5 4L1 2.5M2.5 4l1.5-1" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    immunization: <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M9.5 2.5l4 4-8 8-2 .5.5-2 8-8z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M7.5 4.5l4 4" stroke={color} strokeWidth="1.2"/><path d="M11.5 1l1.5 1.5M3.5 12.5L1.5 14" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    missing:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3"/><path d="M8 5v4M8 11v.5" stroke={color} strokeWidth="1.4" strokeLinecap="round"/></svg>,
    auditlog:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L1.5 5v2.5c0 3.6 2.7 6.1 6.5 7 3.8-.9 6.5-3.4 6.5-7V5L8 1.5z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M5.5 8l1.5 1.5 3-3" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    billing:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="1.5" y="4" width="13" height="9" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M1.5 7h13" stroke={color} strokeWidth="1.3"/><path d="M5 10h2M9 10h2" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    lock:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><rect x="3" y="7.5" width="10" height="7" rx="1.5" stroke={color} strokeWidth="1.3"/><path d="M5 7.5V5a3 3 0 016 0v2.5" stroke={color} strokeWidth="1.3"/><circle cx="8" cy="11" r="1.2" fill={color}/></svg>,
    chevronLeft:  <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    chevronRight: <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    close:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>,
    check:        <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    search:       <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke={color} strokeWidth="1.3"/><path d="M10.5 10.5l3 3" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    bell:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 2a4 4 0 00-4 4v3l-1.5 2.5h11L12 9V6a4 4 0 00-4-4z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/><path d="M6.5 13.5a1.5 1.5 0 003 0" stroke={color} strokeWidth="1.3"/></svg>,
    plus:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>,
    externalLink: <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M7 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1V9" stroke={color} strokeWidth="1.3" strokeLinecap="round"/><path d="M10 2h4v4M14 2l-5 5" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    download:     <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M2.5 12.5h11" stroke={color} strokeWidth="1.3" strokeLinecap="round"/></svg>,
    arrowBack:    <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M13 8H3M7 4L3 8l4 4" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    more:         <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="4" r="1" fill={color}/><circle cx="8" cy="8" r="1" fill={color}/><circle cx="8" cy="12" r="1" fill={color}/></svg>,
    shield:       <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M8 1.5L2 4v4c0 3.5 2.5 5.5 6 6.5 3.5-1 6-3 6-6.5V4L8 1.5z" stroke={color} strokeWidth="1.3" strokeLinejoin="round"/></svg>,
    sliders:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h12M2 12h12" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><circle cx="5" cy="4" r="1.5" fill={color}/><circle cx="11" cy="8" r="1.5" fill={color}/><circle cx="7" cy="12" r="1.5" fill={color}/></svg>,
    notepad:      <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><path d="M3 2.5h10v11H3V2.5z" stroke={color} strokeWidth="1.3"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke={color} strokeWidth="1.2" strokeLinecap="round"/><path d="M6 2.5V1.5M10 2.5V1.5" stroke={color} strokeWidth="1.2" strokeLinecap="round"/></svg>,
    dot:          <svg width={s} height={s} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="4" fill={color}/></svg>,
  };

  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
      {icons[name] || <svg width={s} height={s} viewBox="0 0 16 16" />}
    </span>
  );
}
