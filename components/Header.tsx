'use client';
import { T } from '@/lib/tokens';
import type { Student, Role } from '@/lib/types';
import Icon from './Icon';

interface HeaderProps {
  title: string;
  role: Role;
  studentCtx: Student | null;
  isMobile: boolean;
  onOpenDrawer: () => void;
  onViewStudent: (id: string) => void;
  onClearStudentCtx: () => void;
}

export default function Header({
  title, role, studentCtx, isMobile, onOpenDrawer, onViewStudent, onClearStudentCtx,
}: HeaderProps) {
  const roleBg: Record<Role, string> = {
    nurse: T.tealLight,
    clinician: T.blueLight,
    billing: T.amberLight,
    admin: T.purpleLight,
  };
  const roleColor: Record<Role, string> = {
    nurse: '#1E4A8C',
    clinician: '#1E4A8C',
    billing: '#92400E',
    admin: '#5B21B6',
  };

  return (
    <>
      <header className="t-header" style={{
        height: 52, background: '#fff',
        borderBottom: '0.5px solid #E2E8ED',
        display: 'flex', alignItems: 'center',
        padding: isMobile ? '0 14px' : '0 24px', gap: 12, flexShrink: 0,
      }}>
        {isMobile && (
          <button onClick={onOpenDrawer} aria-label="Open menu" style={{
            width: 36, height: 36, borderRadius: 8,
            border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginLeft: -6, color: '#0F172A',
            WebkitTapHighlightColor: 'transparent',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        )}
        <span className="page-title" style={{
          flex: 1, fontSize: 15, fontWeight: 500, color: '#0F172A',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0,
        }}>
          {title}
        </span>

        {studentCtx && !isMobile && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#EAF1FA', border: '0.5px solid #BDD3EF',
            borderRadius: 6, padding: '4px 10px',
            fontSize: 12, color: '#1E4A8C', fontWeight: 500, cursor: 'pointer',
          }} onClick={() => onViewStudent(studentCtx.id)}>
            <div style={{
              width: 18, height: 18, borderRadius: '50%',
              background: T.teal, color: '#fff', fontSize: 9, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{studentCtx.initials}</div>
            {studentCtx.name}
            <span style={{ fontSize: 11, color: T.textMuted, fontWeight: 400 }}>{studentCtx.id_num}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 10 }}>
          <button style={{
            width: 32, height: 32, borderRadius: 7,
            border: '0.5px solid #E2E8ED', background: '#F9FAFB',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', color: '#64748B',
          }}>
            <Icon name="bell" size={15} color="#64748B" />
            <span style={{
              position: 'absolute', top: -3, right: -3,
              width: 14, height: 14, borderRadius: '50%',
              background: T.red, color: '#fff', fontSize: 9, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1.5px solid #fff',
            }}>3</span>
          </button>

          <div className="header-role-pill" style={{
            fontSize: 11, fontWeight: 500, padding: '3px 8px', borderRadius: 4,
            background: roleBg[role],
            color: roleColor[role],
            textTransform: 'capitalize',
          }}>{role}</div>

          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: T.teal, color: '#fff', fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>TC</div>
        </div>
      </header>

      {/* Mobile student context strip */}
      {studentCtx && isMobile && (
        <div onClick={() => onViewStudent(studentCtx.id)} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: '#EAF1FA', borderBottom: '0.5px solid #BDD3EF',
          padding: '8px 14px', cursor: 'pointer', flexShrink: 0,
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: T.teal, color: '#fff', fontSize: 10, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{studentCtx.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#1E4A8C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{studentCtx.name}</div>
            <div style={{ fontSize: 10, color: '#1E4A8C' }}>{studentCtx.grade} · {studentCtx.id_num}</div>
          </div>
          <button onClick={e => { e.stopPropagation(); onClearStudentCtx(); }} style={{
            width: 26, height: 26, border: 'none', background: 'transparent',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#1E4A8C',
          }}>
            <Icon name="close" size={12} color="#1E4A8C" />
          </button>
        </div>
      )}
    </>
  );
}
