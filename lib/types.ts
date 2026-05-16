export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
  badgeColor?: string;
  roleGate?: string[];
  locked?: boolean;
  liveDot?: boolean;
  unreadDot?: boolean;
}

export interface NavGroup {
  section: string;
  items: NavItem[];
}

export interface Condition {
  severity: "severe" | "moderate" | "managed" | "psychiatric";
  label: string;
  detail: string;
}

export interface Medication {
  name: string;
  dose: string;
  freq: string;
  prescriber: string;
  reviewed: string;
  status: "active" | "overdue";
  isPsych?: boolean;
  start?: string;
}

export interface Module {
  id: string;
  status: "complete" | "in-progress" | "assigned";
}

export interface Session {
  id?: string;
  date?: string;
  time?: string;
  student?: string;
  module?: string;
  type?: string;
  duration?: string;
  attendance?: string;
  status?: string;
}

export interface Referral {
  to: string;
  date: string;
  reason: string;
  status: string;
  update: string;
}

export interface Student {
  id: string;
  name: string;
  initials: string;
  grade: string;
  dob: string;
  age: number;
  id_num: string;
  school: string;
  provider: string;
  hasPsychRecord: boolean;
  conditions: Condition[];
  medications: Medication[];
  modules: Module[];
  sessions: Session[];
  attendanceDots: string[];
  referrals: Referral[];
}

export interface AttendanceFlag {
  student: string;
  school: string;
  pattern: string;
  patternType: "red" | "amber";
  sessions: number;
  last: string;
  trend: string[];
  studentId: string;
}

export interface ActionQueueItem {
  color: string;
  label: string;
  cta: string;
  page: string;
}

export interface TodaySession {
  time: string;
  student: string;
  type: string;
  module: string;
  status: string;
  id: string;
}

export type Role = "nurse" | "clinician" | "billing" | "admin";

export interface ConsentForm {
  id: number;
  student: string;
  school: string;
  form: string;
  signed: string;
  expires: string;
  status: string;
  hasPsych: boolean;
  signedBy: string;
}

export interface InboxDocument {
  id: number;
  name: string;
  student: string;
  school: string;
  ts: string;
  status: string;
  size: string;
  hasPsych: boolean;
  uploader: string;
  unread: boolean;
}

export interface TransferRow {
  student: string;
  id: string;
  doc: string;
  from: string;
  to: string;
  date: string;
  status: string;
  hasPsych: boolean;
}

export interface SessionLogRow {
  id: string;
  date: string;
  student: string;
  module: string;
  type: string;
  duration: string;
  status: string;
  missing: boolean;
}
