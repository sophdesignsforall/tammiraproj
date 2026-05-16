'use client';
import { useState, useEffect } from 'react';
import { T } from '@/lib/tokens';
import { PAGE_TITLES, STUDENTS_DATA } from '@/lib/data';
import type { Student, Session, Role } from '@/lib/types';

import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import BottomTabs from '@/components/BottomTabs';
import TransferModal from '@/components/modals/TransferModal';

import Dashboard from '@/components/screens/Dashboard';
import SessionDetail from '@/components/screens/SessionDetail';
import StudentProfile from '@/components/screens/StudentProfile';
import AttendanceFlags from '@/components/screens/AttendanceFlags';
import StudentRecords from '@/components/screens/StudentRecords';
import ConsentForms from '@/components/screens/ConsentForms';
import Inbox from '@/components/screens/Inbox';
import TransferRequests from '@/components/screens/TransferRequests';
import Referrals from '@/components/screens/Referrals';
import AuditLog from '@/components/screens/AuditLog';
import MissingRecords from '@/components/screens/MissingRecords';
import SessionLog from '@/components/screens/SessionLog';
import Schedule from '@/components/screens/Schedule';
import PlaceholderScreen from '@/components/screens/PlaceholderScreen';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [studentCtx, setStudentCtx] = useState<Student | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);
  const [profileTab, setProfileTab] = useState('overview');
  const [role, setRole] = useState<Role>('clinician');
  const [isMobile, setIsMobile] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    const mq = window.matchMedia('(max-width: 768px)');
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler);
    };
  }, []);

  const handleNav = (id: string) => {
    setPage(id);
    setActiveSession(null);
    if (id === 'transfer-requests') setShowModal(true);
  };

  const handleViewSession = (session: Session) => {
    setActiveSession(session);
    setPage('session-detail');
  };

  const handleViewStudent = (studentId: string, tab?: string) => {
    const student = STUDENTS_DATA.find(s => s.id === studentId) || STUDENTS_DATA[0];
    setStudentCtx(student);
    setActiveStudentId(studentId);
    setPage('student-profile');
    setProfileTab(tab || 'overview');
  };

  const getActiveStudent = (): Student => {
    return STUDENTS_DATA.find(s => s.id === activeStudentId) || STUDENTS_DATA[0];
  };

  const renderPageTitle = () => {
    if (page === 'session-detail') return activeSession?.student || 'Session Detail';
    if (page === 'student-profile') return studentCtx?.name || 'Student Profile';
    return PAGE_TITLES[page] || page;
  };

  const renderContent = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard onNav={handleNav} onViewSession={handleViewSession} onViewStudent={handleViewStudent} />;

      case 'session-detail':
        return (
          <SessionDetail
            session={activeSession}
            onBack={() => setPage('session-log')}
            role={role}
            onViewStudent={handleViewStudent}
          />
        );

      case 'student-profile':
        return (
          <StudentProfile
            student={getActiveStudent()}
            onBack={() => setPage('student-records')}
            role={role}
            initialTab={profileTab}
            onNav={handleNav}
            onViewSession={handleViewSession}
          />
        );

      case 'attendance-flags':
        return <AttendanceFlags onViewStudent={handleViewStudent} />;

      case 'student-records':
      case 'clinical-profiles':
        return <StudentRecords onViewStudent={handleViewStudent} />;

      case 'consent-forms':
        return <ConsentForms onNav={handleNav} />;

      case 'inbox':
        return <Inbox onNav={handleNav} />;

      case 'transfer-requests':
        return <TransferRequests onOpenModal={() => setShowModal(true)} />;

      case 'active-referrals':
      case 'referral-history':
      case 'submit-referral':
        return <Referrals />;

      case 'audit-log':
        return <AuditLog />;

      case 'missing-records':
        return <MissingRecords />;

      case 'session-log':
      case 'live-now':
        return <SessionLog onViewSession={handleViewSession} />;

      case 'schedule':
      case 'upcoming-sessions':
        return <Schedule onViewSession={handleViewSession} />;

      case 'medications-due':
        return <StudentRecords onViewStudent={(id) => handleViewStudent(id, 'medications')} />;

      default:
        return <PlaceholderScreen title={PAGE_TITLES[page] || page} />;
    }
  };

  const padContent = '24px';

  return (
    <div style={{ display: 'flex', height: '100dvh', overflow: 'hidden', background: '#F1F4F6' }}>
      <Sidebar
        active={page}
        onNav={handleNav}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
        role={role}
        studentCtx={studentCtx}
        onClearCtx={() => setStudentCtx(null)}
        isMobile={isMobile}
        mobileOpen={drawerOpen}
        onMobileClose={() => setDrawerOpen(false)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <Header
          title={renderPageTitle()}
          role={role}
          studentCtx={studentCtx}
          isMobile={isMobile}
          onOpenDrawer={() => setDrawerOpen(true)}
          onViewStudent={handleViewStudent}
          onClearStudentCtx={() => setStudentCtx(null)}
        />

        <main className="t-main" style={{
          flex: 1, overflowY: 'auto', overflowX: 'hidden',
          padding: isMobile ? 14 : padContent,
          paddingBottom: isMobile ? 'calc(90px + env(safe-area-inset-bottom))' : padContent,
        }}>
          {renderContent()}
        </main>
      </div>

      {/* Mobile Bottom Tabs */}
      {isMobile && (
        <BottomTabs
          page={page}
          onNav={handleNav}
          onOpenDrawer={() => setDrawerOpen(true)}
          drawerOpen={drawerOpen}
        />
      )}

      {/* Transfer Modal */}
      {showModal && <TransferModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
