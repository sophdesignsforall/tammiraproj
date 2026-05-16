// ─── DESIGN TOKENS ────────────────────────────────────────────────────────
const T = {
  // Layout
  sidebarBg: "#FAFAFA",
  pageBg: "#F5F7FA",
  cardBg: "#FFFFFF",
  border: "#E5E5E5",
  // Text
  textPrimary: "#0A0A0A",
  textSecondary: "#404040",
  textMuted: "#737373",
  // Brand (Tammira palette — teal name kept for code compat, value = navy)
  teal: "#1E4A8C",           // brand navy (primary)
  tealLight: "#EAF1FA",      // light navy tint (active state)
  brand: "#1E4A8C",
  brandMid: "#3E86D4",       // medium blue, interactive
  brandLight: "#A8C4E0",     // light sky blue
  coral: "#F23D6D",          // energetic accent / urgent CTA
  cream: "#EEE6DF",          // warm surface variant
  slate: "#2D3560",          // deep slate, sidebar / dark accents
  slateLight: "#F5F5F5",
  // Semantic — keep meaning, retune to Tammira
  amber: "#F59E0B",
  amberLight: "#FFF8EB",
  red: "#DC2626",
  redLight: "#FEF1F1",
  blue: "#3E86D4",
  blueLight: "#EAF1FA",
  purple: "#7C3AED",
  purpleLight: "#F5F3FF",
  green: "#22C55E",
  greenLight: "#E8F8EF",
};

// ─── NAV STRUCTURE ─────────────────────────────────────────────────────────
const NAV_GROUPS = [
  { section: "OVERVIEW", items: [
    { id: "dashboard",    label: "Dashboard",       icon: "dashboard" },
    { id: "alerts",       label: "Alerts",          icon: "alert",    badge: 3, badgeColor: T.red },
    { id: "schedule",     label: "My Schedule",     icon: "calendar" },
  ]},
  { section: "STUDENTS", items: [
    { id: "student-records",    label: "Student Records",     icon: "users" },
    { id: "clinical-profiles",  label: "Clinical Profiles",   icon: "clipboard" },
    { id: "medications",        label: "Medications",         icon: "pill",   roleGate: ["clinician","admin"] },
    { id: "psych-history",      label: "Psychiatric History", icon: "brain",  roleGate: ["clinician","admin"], locked: true },
    { id: "learning-progress",  label: "Learning Progress",   icon: "progress" },
  ]},
  { section: "SESSIONS", items: [
    { id: "upcoming-sessions",  label: "Upcoming Sessions",   icon: "calendar" },
    { id: "live-now",           label: "Live Now",            icon: "pulse",  liveDot: true },
    { id: "session-log",        label: "Session Log",         icon: "log" },
    { id: "attendance-flags",   label: "Attendance Flags",    icon: "flag",   badge: 2, badgeColor: T.amber },
  ]},
  { section: "DOCUMENTS", items: [
    { id: "inbox",              label: "Inbox",               icon: "inbox",  unreadDot: true },
    { id: "transfer-requests",  label: "Transfer Requests",   icon: "transfer", badge: 1 },
    { id: "consent-forms",      label: "Consent Forms",       icon: "consent" },
    { id: "doc-archive",        label: "Archive",             icon: "archive" },
  ]},
  { section: "REFERRALS", items: [
    { id: "active-referrals",   label: "Active Referrals",    icon: "referral" },
    { id: "submit-referral",    label: "Submit Referral",     icon: "submit" },
    { id: "referral-history",   label: "History",             icon: "history" },
  ]},
  { section: "COMPLIANCE", items: [
    { id: "immunization-report",label: "Immunization Report", icon: "immunization" },
    { id: "missing-records",    label: "Missing Records",     icon: "missing" },
    { id: "audit-log",          label: "Audit Log",           icon: "auditlog" },
    { id: "billing",            label: "Billing",             icon: "billing", roleGate: ["billing","admin"] },
  ]},
];

const PAGE_TITLES = {
  dashboard:           "Dashboard",
  alerts:              "Alerts",
  schedule:            "My Schedule",
  "student-records":   "Student Records",
  "clinical-profiles": "Clinical Profiles",
  medications:         "Medications",
  "psych-history":     "Psychiatric History",
  "learning-progress": "Learning Progress",
  "upcoming-sessions": "Upcoming Sessions",
  "live-now":          "Live Now",
  "session-log":       "Session Log",
  "attendance-flags":  "Attendance Flags",
  inbox:               "Inbox",
  "transfer-requests": "Transfer Requests",
  "consent-forms":     "Consent Forms",
  "doc-archive":       "Archive",
  "active-referrals":  "Active Referrals",
  "submit-referral":   "Submit Referral",
  "referral-history":  "Referral History",
  "immunization-report":"Immunization Report",
  "missing-records":   "Missing Records",
  "audit-log":         "Audit Log",
  billing:             "Billing",
  "session-detail":    "Session Detail",
  "student-profile":   "Student Profile",
};

// ─── MOCK DATA ─────────────────────────────────────────────────────────────
const STUDENTS_DATA = [
  {
    id: "st1", name: "Marcus Thompson", initials: "MT", grade: "Grade 9",
    dob: "Jan 14, 2010", age: 16, id_num: "#4421",
    school: "Lincoln High School", provider: "Dr. Anisha Kapoor, MD",
    hasPsychRecord: true,
    conditions: [
      { severity: "severe",     label: "Peanut allergy",  detail: "EpiPen required" },
      { severity: "moderate",   label: "Asthma",          detail: "Rescue inhaler" },
      { severity: "managed",    label: "ADHD",            detail: "Medication — Adderall 10mg" },
      { severity: "psychiatric",label: "Anxiety disorder",detail: "Active treatment plan" },
    ],
    medications: [
      { name: "Adderall XR",     dose: "10mg",  freq: "Daily AM",     prescriber: "Dr. Kapoor",   reviewed: "Mar 2026", status: "active" },
      { name: "Fluoxetine",      dose: "20mg",  freq: "Daily AM",     prescriber: "Dr. Kapoor",   reviewed: "Jan 2026", status: "overdue", isPsych: true },
      { name: "Albuterol inhaler",dose:"2 puffs",freq:"As needed",    prescriber: "Dr. Rivera",   reviewed: "Apr 2026", status: "active" },
    ],
    modules: [
      { id:"1.1", status:"complete" }, { id:"1.2", status:"complete" },
      { id:"1.3", status:"in-progress" }, { id:"1.4", status:"assigned" },
      { id:"2.1", status:"assigned" },
    ],
    sessions: [
      { date:"Apr 28", module:"1.3 Coping Skills", type:"1:1", duration:"22m", attendance:"attended" },
      { date:"Apr 21", module:"1.2 Emotions",      type:"Group", duration:"18m", attendance:"left-early" },
      { date:"Apr 14", module:"1.2 Emotions",      type:"Group", duration:"0m",  attendance:"no-show" },
      { date:"Apr 7",  module:"1.1 Self-Identity", type:"1:1",   duration:"25m", attendance:"attended" },
      { date:"Mar 31", module:"1.1 Self-Identity", type:"1:1",   duration:"24m", attendance:"attended" },
    ],
    attendanceDots: ["teal","amber","red","teal","teal","amber","teal","teal"],
    referrals: [
      { to:"Dr. Patel, Psychiatry", date:"Mar 15, 2026", reason:"Anxiety evaluation", status:"Active", update:"Apr 10 — Appointment scheduled" },
      { to:"CareHub Clinic",        date:"Jan 8, 2026",  reason:"ADHD follow-up",     status:"Complete", update:"Feb 20 — Report received" },
    ],
  },
  {
    id: "st2", name: "Linh Nguyen", initials: "LN", grade: "Grade 8",
    dob: "Sep 12, 2011", age: 14, id_num: "#3887",
    school: "Westview Middle School", provider: "Dr. James Rivera, MD",
    hasPsychRecord: false,
    conditions: [
      { severity: "moderate", label: "Asthma", detail: "Mild intermittent" },
    ],
    medications: [
      { name: "Albuterol inhaler", dose: "2 puffs", freq: "As needed", prescriber: "Dr. Rivera", reviewed: "Feb 2026", status: "active" },
    ],
    modules: [
      { id:"1.1", status:"complete" },{ id:"1.2", status:"complete" },
      { id:"1.3", status:"complete" },{ id:"1.4", status:"in-progress" },
    ],
    sessions: [
      { date:"Apr 28", module:"1.4 Relationships", type:"Group", duration:"4m",  attendance:"left-early" },
      { date:"Apr 21", module:"1.3 Coping Skills", type:"Group", duration:"4m",  attendance:"left-early" },
      { date:"Apr 14", module:"1.3 Coping Skills", type:"Group", duration:"3m",  attendance:"left-early" },
      { date:"Apr 7",  module:"1.2 Emotions",      type:"Group", duration:"20m", attendance:"attended" },
      { date:"Mar 31", module:"1.1 Self-Identity", type:"1:1",   duration:"24m", attendance:"attended" },
    ],
    attendanceDots: ["amber","amber","amber","teal","teal","teal","teal","teal"],
    referrals: [],
  },
];

const TODAY_SESSIONS = [
  { time:"9:00 AM",  student:"Group: Self-Identity",     type:"Group",  module:"1.1: Who Am I?",       status:"complete",  id:"s1" },
  { time:"10:30 AM", student:"Marcus Thompson",           type:"1:1",    module:"1.3: Coping Skills",   status:"complete",  id:"s2" },
  { time:"12:00 PM", student:"Group: Coping Skills",     type:"Group",  module:"1.3: Coping Skills",   status:"complete",  id:"s3" },
  { time:"2:00 PM",  student:"Linh Nguyen",               type:"1:1",    module:"1.4: Relationships",   status:"live",      id:"s4" },
  { time:"3:30 PM",  student:"Akansha Thomas",            type:"1:1",    module:"2.1: Boundaries",      status:"upcoming",  id:"s5" },
  { time:"4:30 PM",  student:"Group: Advanced Skills",   type:"Group",  module:"2.2: Communication",   status:"upcoming",  id:"s6" },
];

const ACTION_QUEUE = [
  { color: T.red,    label:"Session from Apr 30 has no documentation",                    cta:"Add notes",       page:"session-log" },
  { color: T.amber,  label:"Linh N. left session after 4 min (3rd time in a row)",        cta:"View pattern",    page:"attendance-flags" },
  { color: T.amber,  label:"Consent form for Marcus T. expires in 7 days",                cta:"Review",          page:"consent-forms" },
  { color: T.blue,   label:"Transfer request from Lincoln High — Marcus T.",              cta:"Review document", page:"transfer-requests" },
  { color: T.teal,   label:"Referral response received for Akansha T.",                   cta:"View update",     page:"active-referrals" },
];

const ATTENDANCE_FLAGS = [
  { student:"Linh Nguyen",     school:"Westview Middle", pattern:"Left early 3×", patternType:"amber", sessions:3, last:"Apr 28", trend:["teal","teal","teal","teal","teal","amber","amber","amber"], studentId:"st2" },
  { student:"Marcus Thompson", school:"Lincoln High",    pattern:"No-show 2×",    patternType:"red",   sessions:5, last:"Apr 28", trend:["teal","teal","red","teal","red","teal","amber","teal"],    studentId:"st1" },
  { student:"Devon Carter",    school:"Lincoln High",    pattern:"Declining engagement", patternType:"amber", sessions:4, last:"Apr 21", trend:["teal","teal","teal","amber","amber","amber","red","slate"], studentId:"st3" },
  { student:"Yemi Adebayo",    school:"Eastwood Elem",   pattern:"Missed module deadlines", patternType:"amber", sessions:2, last:"Apr 14", trend:["teal","teal","teal","teal","teal","amber","slate","slate"], studentId:"st4" },
  { student:"Priya Singh",     school:"Ridgeline Middle",pattern:"No-show 2×",    patternType:"red",   sessions:3, last:"Apr 7",  trend:["teal","teal","teal","red","teal","red","teal","slate"],  studentId:"st5" },
  { student:"Theo Vasquez",    school:"Westview Middle", pattern:"Left early 2×", patternType:"amber", sessions:2, last:"Apr 28", trend:["teal","teal","amber","teal","teal","amber","teal","teal"], studentId:"st6" },
  { student:"Jordan Kim",      school:"Lincoln High",    pattern:"Declining engagement", patternType:"amber", sessions:3, last:"Apr 21", trend:["teal","amber","amber","amber","red","teal","teal","teal"], studentId:"st7" },
  { student:"Sofia Reyes",     school:"Eastwood Elem",   pattern:"Left early 2×", patternType:"amber", sessions:2, last:"Apr 14", trend:["teal","teal","teal","amber","teal","amber","teal","teal"], studentId:"st8" },
];

// ─── SHARED PILL COMPONENTS ────────────────────────────────────────────────

const PsychBadge = () => (
  <span style={{
    display:"inline-flex", alignItems:"center", gap:4,
    background: T.purpleLight, color: T.purple,
    fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:4,
    border:`0.5px solid #DDD6FE`, whiteSpace:"nowrap", letterSpacing:"0.02em",
  }}>
    <Icon name="lock" size={10} color={T.purple} />
    Sensitive — 42 CFR Part 2
  </span>
);

const StatusPill = ({ status }) => {
  const map = {
    complete:    { bg: T.greenLight,  color: "#166534",  label: "Complete" },
    active:      { bg: T.tealLight,   color: "#1E4A8C",  label: "Active" },
    attended:    { bg: T.greenLight,  color: "#166534",  label: "Attended" },
    upcoming:    { bg: T.blueLight,   color: "#1E4A8C",  label: "Upcoming" },
    pending:     { bg: T.amberLight,  color: "#92400E",  label: "Pending" },
    "follow-up": { bg: T.amberLight,  color: "#92400E",  label: "Follow-up" },
    "left-early":{ bg: T.amberLight,  color: "#92400E",  label: "Left early" },
    urgent:      { bg: T.redLight,    color: "#991B1B",  label: "Urgent" },
    overdue:     { bg: T.redLight,    color: "#991B1B",  label: "Overdue" },
    "no-show":   { bg: T.redLight,    color: "#991B1B",  label: "No-show" },
    transferred: { bg: T.blueLight,   color: "#1E4A8C",  label: "Transferred" },
    sent:        { bg: T.blueLight,   color: "#1E4A8C",  label: "Sent" },
    archived:    { bg: "#F1F5F9",     color: "#404040",  label: "Archived" },
    closed:      { bg: "#F1F5F9",     color: "#404040",  label: "Closed" },
    psychiatric: { bg: T.purpleLight, color: "#5B21B6",  label: "Psychiatric" },
    live:        { bg: T.greenLight,  color: "#166534",  label: "Live Now" },
    expiring:    { bg: T.amberLight,  color: "#92400E",  label: "Expiring" },
    expired:     { bg: T.redLight,    color: "#991B1B",  label: "Expired" },
    reviewed:    { bg: T.greenLight,  color: "#166534",  label: "Reviewed" },
  };
  const s = map[status?.toLowerCase()] || { bg:"#F1F5F9", color:"#404040", label: status };
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:5,
      background:s.bg, color:s.color,
      fontSize:11, fontWeight:500, padding:"2px 8px", borderRadius:4,
      whiteSpace:"nowrap",
    }}>
      {status?.toLowerCase() === "live" && (
        <span style={{width:6,height:6,borderRadius:"50%",background:T.green,boxShadow:`0 0 0 2px ${T.greenLight}`,display:"inline-block",animation:"livePulse 1.5s ease-in-out infinite"}}></span>
      )}
      {s.label}
    </span>
  );
};

const TypePill = ({ label, color = T.blue }) => (
  <span style={{
    display:"inline-flex", fontSize:11, fontWeight:500,
    padding:"2px 8px", borderRadius:4, whiteSpace:"nowrap",
    background: color === T.blue ? T.blueLight :
                color === T.purple ? T.purpleLight :
                color === T.amber ? T.amberLight :
                color === T.teal ? T.tealLight : "#F1F5F9",
    color,
  }}>{label}</span>
);

const AttendanceDot = ({ state, size = 8 }) => {
  const colors = { teal: T.teal, amber: T.amber, red: T.red, slate: "#CBD5E1" };
  return (
    <span style={{
      display:"inline-block", width:size, height:size, borderRadius:"50%",
      background: colors[state] || "#CBD5E1", flexShrink:0,
    }}></span>
  );
};

const SectionLabel = ({ children }) => (
  <div style={{
    fontSize:10, fontWeight:500, color:T.textMuted,
    textTransform:"uppercase", letterSpacing:"0.08em",
    marginBottom:10,
  }}>{children}</div>
);

const Card = ({ children, style = {}, noPad = false, className = "" }) => (
  <div className={`t-card ${className}`} style={{
    background: T.cardBg,
    border: `0.5px solid ${T.border}`,
    borderRadius:8,
    padding: noPad ? 0 : "18px 20px",
    ...style,
  }}>{children}</div>
);

const Callout = ({ color, children }) => (
  <div style={{
    background: color === "red" ? T.redLight : color === "amber" ? T.amberLight : T.blueLight,
    border: `0.5px solid ${color === "red" ? "#FECACA" : color === "amber" ? "#FDE68A" : "#BFDBFE"}`,
    borderRadius:6, padding:"9px 13px",
    fontSize:12, color: color === "red" ? "#991B1B" : color === "amber" ? "#92400E" : "#1E4A8C",
    display:"flex", alignItems:"flex-start", gap:8,
  }}>
    <Icon name="alert" size={13} color={color === "red" ? "#DC2626" : color === "amber" ? "#F59E0B" : T.blue} />
    <span>{children}</span>
  </div>
);

const Btn = ({ children, variant = "primary", onClick, disabled = false, style = {} }) => {
  const base = {
    display:"inline-flex", alignItems:"center", gap:6,
    padding:"7px 14px", borderRadius:6, fontSize:13, fontWeight:500,
    cursor: disabled ? "not-allowed" : "pointer", border:"none",
    fontFamily:"Inter, sans-serif", transition:"all 0.13s",
    whiteSpace:"nowrap", ...style,
  };
  const variants = {
    primary:  { background: T.teal,        color:"#fff",       opacity: disabled ? 0.5 : 1 },
    outline:  { background:"transparent",  color: T.textSecondary, border:`0.5px solid ${T.border}`, background:"#fff" },
    amber:    { background:"transparent",  color: "#92400E",   border:`0.5px solid #FDE68A`, background: T.amberLight },
    ghost:    { background:"transparent",  color: T.textSecondary, padding:"7px 10px" },
  };
  return (
    <button style={{...base,...variants[variant]}} onClick={disabled ? undefined : onClick} disabled={disabled}>
      {children}
    </button>
  );
};

Object.assign(window, {
  T, NAV_GROUPS, PAGE_TITLES,
  STUDENTS_DATA, TODAY_SESSIONS, ACTION_QUEUE, ATTENDANCE_FLAGS,
  PsychBadge, StatusPill, TypePill, AttendanceDot, SectionLabel, Card, Callout, Btn,
});
