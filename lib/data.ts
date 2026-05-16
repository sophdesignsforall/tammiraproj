import { T } from './tokens';
import type {
  NavGroup, Student, AttendanceFlag, ActionQueueItem, TodaySession,
  ConsentForm, InboxDocument, TransferRow, SessionLogRow
} from './types';

export const NAV_GROUPS: NavGroup[] = [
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

export const PAGE_TITLES: Record<string, string> = {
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

export const STUDENTS_DATA: Student[] = [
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
      { date:"Apr 28", module:"1.3 Coping Skills", type:"1:1",   duration:"22m", attendance:"attended" },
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

export const TODAY_SESSIONS: TodaySession[] = [
  { time:"9:00 AM",  student:"Group: Self-Identity",     type:"Group",  module:"1.1: Who Am I?",       status:"complete",  id:"s1" },
  { time:"10:30 AM", student:"Marcus Thompson",           type:"1:1",    module:"1.3: Coping Skills",   status:"complete",  id:"s2" },
  { time:"12:00 PM", student:"Group: Coping Skills",     type:"Group",  module:"1.3: Coping Skills",   status:"complete",  id:"s3" },
  { time:"2:00 PM",  student:"Linh Nguyen",               type:"1:1",    module:"1.4: Relationships",   status:"live",      id:"s4" },
  { time:"3:30 PM",  student:"Akansha Thomas",            type:"1:1",    module:"2.1: Boundaries",      status:"upcoming",  id:"s5" },
  { time:"4:30 PM",  student:"Group: Advanced Skills",   type:"Group",  module:"2.2: Communication",   status:"upcoming",  id:"s6" },
];

export const ACTION_QUEUE: ActionQueueItem[] = [
  { color: T.red,    label:"Session from Apr 30 has no documentation",                    cta:"Add notes",       page:"session-log" },
  { color: T.amber,  label:"Linh N. left session after 4 min (3rd time in a row)",        cta:"View pattern",    page:"attendance-flags" },
  { color: T.amber,  label:"Consent form for Marcus T. expires in 7 days",                cta:"Review",          page:"consent-forms" },
  { color: T.blue,   label:"Transfer request from Lincoln High — Marcus T.",              cta:"Review document", page:"transfer-requests" },
  { color: T.teal,   label:"Referral response received for Akansha T.",                   cta:"View update",     page:"active-referrals" },
];

export const ATTENDANCE_FLAGS: AttendanceFlag[] = [
  { student:"Linh Nguyen",     school:"Westview Middle", pattern:"Left early 3×", patternType:"amber", sessions:3, last:"Apr 28", trend:["teal","teal","teal","teal","teal","amber","amber","amber"], studentId:"st2" },
  { student:"Marcus Thompson", school:"Lincoln High",    pattern:"No-show 2×",    patternType:"red",   sessions:5, last:"Apr 28", trend:["teal","teal","red","teal","red","teal","amber","teal"],    studentId:"st1" },
  { student:"Devon Carter",    school:"Lincoln High",    pattern:"Declining engagement", patternType:"amber", sessions:4, last:"Apr 21", trend:["teal","teal","teal","amber","amber","amber","red","slate"], studentId:"st3" },
  { student:"Yemi Adebayo",    school:"Eastwood Elem",   pattern:"Missed module deadlines", patternType:"amber", sessions:2, last:"Apr 14", trend:["teal","teal","teal","teal","teal","amber","slate","slate"], studentId:"st4" },
  { student:"Priya Singh",     school:"Ridgeline Middle",pattern:"No-show 2×",    patternType:"red",   sessions:3, last:"Apr 7",  trend:["teal","teal","teal","red","teal","red","teal","slate"],  studentId:"st5" },
  { student:"Theo Vasquez",    school:"Westview Middle", pattern:"Left early 2×", patternType:"amber", sessions:2, last:"Apr 28", trend:["teal","teal","amber","teal","teal","amber","teal","teal"], studentId:"st6" },
  { student:"Jordan Kim",      school:"Lincoln High",    pattern:"Declining engagement", patternType:"amber", sessions:3, last:"Apr 21", trend:["teal","amber","amber","amber","red","teal","teal","teal"], studentId:"st7" },
  { student:"Sofia Reyes",     school:"Eastwood Elem",   pattern:"Left early 2×", patternType:"amber", sessions:2, last:"Apr 14", trend:["teal","teal","teal","amber","teal","amber","teal","teal"], studentId:"st8" },
];

export const CONSENT_FORMS: ConsentForm[] = [
  {id:1,student:"Marcus Thompson",school:"Lincoln High",form:"Mental Health Services Consent",signed:"Jan 14, 2026",expires:"Jan 14, 2027",status:"active",hasPsych:true,signedBy:"David Thompson (Parent)"},
  {id:2,student:"Marcus Thompson",school:"Lincoln High",form:"42 CFR Part 2 Disclosure Authorization",signed:"Jan 14, 2026",expires:"Jan 14, 2027",status:"active",hasPsych:true,signedBy:"David Thompson (Parent)"},
  {id:3,student:"Linh Nguyen",school:"Westview Middle",form:"Telehealth Consent Form",signed:"Sep 5, 2025",expires:"Sep 5, 2026",status:"active",hasPsych:false,signedBy:"Minh Nguyen (Parent)"},
  {id:4,student:"Marcus Thompson",school:"Lincoln High",form:"Records Release — Dr. Rivera",signed:"Mar 1, 2026",expires:"Mar 1, 2027",status:"active",hasPsych:false,signedBy:"David Thompson (Parent)"},
  {id:5,student:"Devon Carter",school:"Lincoln High",form:"Mental Health Services Consent",signed:"Aug 20, 2025",expires:"Aug 20, 2026",status:"expiring",hasPsych:true,signedBy:"Rosalind Carter (Parent)"},
  {id:6,student:"Jordan Kim",school:"Lincoln High",form:"Emergency Contact Authorization",signed:"Aug 15, 2024",expires:"Aug 15, 2025",status:"expired",hasPsych:false,signedBy:"Jin Kim (Parent)"},
];

export const INBOX_DOCS: InboxDocument[] = [
  {id:1,name:"Annual Physical Exam 2025",student:"Marcus T.",school:"Lincoln High",ts:"Apr 28, 2026 · 9:41 AM",status:"pending",size:"2.4 MB",hasPsych:false,uploader:"J. Carter, RN",unread:true},
  {id:2,name:"42 CFR Part 2 Disclosure Auth",student:"Devon C.",school:"Lincoln High",ts:"Apr 27, 2026 · 2:15 PM",status:"pending",size:"340 KB",hasPsych:true,uploader:"D. Carter (Parent)",unread:true},
  {id:3,name:"Asthma Action Plan 2026",student:"Linh N.",school:"Westview Middle",ts:"Apr 26, 2026 · 11:02 AM",status:"reviewed",size:"840 KB",hasPsych:false,uploader:"K. Reyes, RN",unread:false},
  {id:4,name:"IEP Accommodation Update",student:"Priya S.",school:"Ridgeline Middle",ts:"Apr 24, 2026 · 8:55 AM",status:"pending",size:"1.1 MB",hasPsych:false,uploader:"School Admin",unread:true},
  {id:5,name:"Vision Screening Report",student:"Aaliyah M.",school:"Westview Middle",ts:"Apr 22, 2026 · 3:30 PM",status:"reviewed",size:"580 KB",hasPsych:false,uploader:"P. Singh, RN",unread:false},
];

export const TRANSFER_ROWS: TransferRow[] = [
  {student:"Marcus T., Gr 9", id:"#4421", doc:"Annual Physical Exam 2025", from:"Lincoln High · Nurse S. Nguyen", to:"CareHub Clinic · Dr. Rivera", date:"Apr 30, 2026", status:"pending", hasPsych:true},
  {student:"Jordan K., Gr 11",id:"#5502", doc:"Asthma Action Plan 2026",   from:"Lincoln High · Nurse S. Nguyen", to:"City Respiratory Clinic",      date:"Apr 28, 2026", status:"pending", hasPsych:false},
  {student:"Aaliyah M., Gr 7",id:"#2984", doc:"Vision Screening Report",   from:"Westview Middle",                to:"Tammira Clinic",               date:"Apr 22, 2026", status:"active",  hasPsych:false},
];

export const SESSION_LOG_ROWS: SessionLogRow[] = [
  {id:"sl1", date:"May 4",  student:"Group: Self-Identity", module:"1.1 Who Am I?",    type:"Group", duration:"22m", status:"complete",   missing:false},
  {id:"sl2", date:"May 4",  student:"Marcus Thompson",      module:"1.3 Coping",       type:"1:1",   duration:"19m", status:"complete",   missing:false},
  {id:"sl3", date:"May 2",  student:"Linh Nguyen",          module:"1.4 Relationships",type:"1:1",   duration:"4m",  status:"left-early", missing:false},
  {id:"sl4", date:"Apr 30", student:"Group: Coping Skills", module:"1.3 Coping",       type:"Group", duration:"25m", status:"complete",   missing:true},
  {id:"sl5", date:"Apr 28", student:"Marcus Thompson",      module:"1.2 Emotions",     type:"1:1",   duration:"22m", status:"complete",   missing:false},
  {id:"sl6", date:"Apr 28", student:"Jordan Kim",           module:"1.1 Who Am I?",    type:"1:1",   duration:"0m",  status:"no-show",    missing:false},
];
