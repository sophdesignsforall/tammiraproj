'use client';
import { T } from '@/lib/tokens';
import { NAV_GROUPS } from '@/lib/data';
import type { Student } from '@/lib/types';
import Icon from './Icon';

interface SidebarProps {
  active: string;
  onNav: (id: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  role: string;
  studentCtx: Student | null;
  onClearCtx: () => void;
  isMobile?: boolean;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({
  active, onNav, collapsed, onToggle, role, studentCtx, onClearCtx,
  isMobile = false, mobileOpen = false, onMobileClose,
}: SidebarProps) {
  const isGated = (item: { roleGate?: string[] }) =>
    !!(item.roleGate && !item.roleGate.includes(role));

  const handleNavClick = (id: string) => {
    onNav(id);
    if (isMobile && onMobileClose) onMobileClose();
  };

  const navStyle: React.CSSProperties = isMobile ? {
    width: '100vw', minWidth: '100vw', background: T.sidebarBg,
    borderRight: 'none',
    display: 'flex', flexDirection: 'column',
    height: '100dvh', overflow: 'hidden',
    position: 'fixed', top: 0, left: 0, zIndex: 301,
    transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
    paddingTop: 'env(safe-area-inset-top)',
    paddingBottom: 'env(safe-area-inset-bottom)',
  } : {
    width: collapsed ? 52 : 240,
    minWidth: collapsed ? 52 : 240,
    background: T.sidebarBg,
    borderRight: `0.5px solid ${T.border}`,
    display: 'flex', flexDirection: 'column',
    height: '100vh', overflow: 'hidden',
    transition: 'width 0.2s ease, min-width 0.2s ease',
    position: 'relative', zIndex: 10, flexShrink: 0,
  };

  return (
    <nav
      className={isMobile ? 't-mobile-drawer' : 't-sidebar-desktop'}
      style={navStyle}
    >
      {/* HEADER */}
      <div style={{
        height: 52, display: 'flex', alignItems: 'center',
        padding: '0 14px',
        borderBottom: `0.5px solid ${T.border}`,
        gap: 10, flexShrink: 0, overflow: 'hidden',
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: 6, background: T.teal,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, transform: 'rotate(45deg)', overflow: 'hidden',
        }}>
          <div style={{ transform: 'rotate(-45deg)', color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '-0.5px' }}>T</div>
        </div>
        {!collapsed && (
          <span style={{ fontSize: 14, fontWeight: 600, color: T.textPrimary, letterSpacing: '-0.3px', flex: 1 }}>TAMMIRA</span>
        )}
        <button
          onClick={isMobile ? onMobileClose : onToggle}
          style={{
            width: isMobile ? 28 : 20, height: isMobile ? 28 : 20,
            borderRadius: isMobile ? 6 : 4,
            border: `0.5px solid ${T.border}`, background: 'transparent',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: T.textMuted, transition: 'background 0.12s', flexShrink: 0,
          }}
        >
          <Icon
            name={isMobile ? 'close' : (collapsed ? 'chevronRight' : 'chevronLeft')}
            size={isMobile ? 12 : 11}
            color={T.textMuted}
          />
        </button>
      </div>

      {/* STUDENT CONTEXT STRIP */}
      {studentCtx && (
        <div style={{
          borderBottom: `0.5px solid ${T.border}`,
          borderLeft: `3px solid ${T.teal}`,
          background: '#EAF1FA',
          padding: collapsed ? '10px 12px' : '10px 14px',
          flexShrink: 0, overflow: 'hidden',
        }}>
          {collapsed ? (
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: T.teal, color: '#fff',
              fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{studentCtx.initials}</div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                background: T.teal, color: '#fff',
                fontSize: 11, fontWeight: 700, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{studentCtx.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{studentCtx.name}</div>
                <div style={{ fontSize: 11, color: T.textSecondary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{studentCtx.grade} · {studentCtx.school}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>{studentCtx.id_num}</div>
              </div>
              <button onClick={onClearCtx} style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: T.textMuted, padding: 2, borderRadius: 3, display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon name="close" size={11} color={T.textMuted} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* NAV */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {NAV_GROUPS.map(group => (
          <div key={group.section} style={{ marginBottom: 2 }}>
            {!collapsed && (
              <div style={{
                fontSize: 10, fontWeight: 500, color: T.textMuted,
                textTransform: 'uppercase', letterSpacing: '0.08em',
                padding: '10px 16px 4px',
              }}>{group.section}</div>
            )}
            {group.items.map(item => {
              const gated = isGated(item);
              const isActive = active === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => !gated && handleNavClick(item.id)}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: isMobile ? 12 : 9,
                    padding: isMobile ? '11px 18px' : (collapsed ? '8px 18px' : '7px 16px'),
                    borderLeft: `2.5px solid ${isActive ? T.teal : 'transparent'}`,
                    background: isActive ? T.tealLight : 'transparent',
                    cursor: gated ? 'default' : 'pointer',
                    opacity: gated ? 0.45 : 1,
                    transition: 'background 0.12s',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={e => { if (!isActive && !gated) (e.currentTarget as HTMLElement).style.background = '#F1F5F9'; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = isActive ? T.tealLight : 'transparent'; }}
                >
                  <span style={{ color: isActive ? T.teal : T.textSecondary, flexShrink: 0, display: 'flex' }}>
                    <Icon name={item.icon} size={14} color={isActive ? T.teal : T.textSecondary} />
                  </span>
                  {!collapsed && (
                    <>
                      <span style={{
                        fontSize: 13, color: isActive ? T.textPrimary : T.textSecondary,
                        fontWeight: isActive ? 500 : 400, flex: 1, whiteSpace: 'nowrap',
                        overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>{item.label}</span>
                      {item.locked && role === 'nurse' && (
                        <Icon name="lock" size={11} color={T.purple} />
                      )}
                      {item.badge && (
                        <span style={{
                          background: item.badgeColor || T.blue,
                          color: '#fff', fontSize: 10, fontWeight: 600,
                          padding: '1px 6px', borderRadius: 10, flexShrink: 0,
                        }}>{item.badge}</span>
                      )}
                      {item.liveDot && (
                        <span style={{
                          width: 7, height: 7, borderRadius: '50%',
                          background: '#22C55E', flexShrink: 0,
                          boxShadow: '0 0 0 2px #dcfce7',
                          animation: 'livePulse 1.5s ease-in-out infinite',
                        }} />
                      )}
                      {item.unreadDot && (
                        <span style={{
                          width: 7, height: 7, borderRadius: '50%',
                          background: T.blue, flexShrink: 0,
                        }} />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* BOTTOM — user identity */}
      <div style={{
        borderTop: `0.5px solid ${T.border}`,
        padding: collapsed ? '12px' : '12px 14px',
        flexShrink: 0, overflow: 'hidden',
      }}>
        {collapsed ? (
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: T.teal, color: '#fff',
            fontSize: 12, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>TC</div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: T.teal, color: '#fff',
              fontSize: 11, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>TC</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Taylor Chesney</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <span style={{
                  fontSize: 10, fontWeight: 500, padding: '1px 6px', borderRadius: 4,
                  background: T.tealLight, color: '#1E4A8C',
                }}>RN · Lincoln High</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
                <span style={{ fontSize: 10, color: T.textMuted }}>Session active</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
