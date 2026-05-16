'use client';
import { T } from '@/lib/tokens';
import Icon from './Icon';

interface BottomTabsProps {
  page: string;
  onNav: (id: string) => void;
  onOpenDrawer: () => void;
  drawerOpen: boolean;
}

const TABS = [
  { id: 'dashboard',       label: 'Home',     icon: 'dashboard' },
  { id: 'student-records', label: 'Students', icon: 'users' },
  { id: 'schedule',        label: 'Schedule', icon: 'calendar' },
  { id: 'inbox',           label: 'Inbox',    icon: 'inbox', badge: 1 },
  { id: '__more',          label: 'More',     icon: 'more' },
];

export default function BottomTabs({ page, onNav, onOpenDrawer, drawerOpen }: BottomTabsProps) {
  return (
    <nav className="bottom-tabs" aria-label="Primary">
      {TABS.map(tab => {
        const isActive = tab.id === page || (tab.id === '__more' && drawerOpen);
        return (
          <button
            key={tab.id}
            className={`bottom-tab ${isActive ? 'active' : ''}`}
            onClick={() => {
              if (tab.id === '__more') { onOpenDrawer(); return; }
              onNav(tab.id);
            }}
          >
            <span style={{ display: 'flex', color: isActive ? T.teal : '#94A3B8' }}>
              {tab.id === '__more' ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              ) : (
                <Icon name={tab.icon} size={20} color={isActive ? T.teal : '#94A3B8'} />
              )}
            </span>
            <span>{tab.label}</span>
            {tab.badge && <span className="tab-dot">{tab.badge}</span>}
          </button>
        );
      })}
    </nav>
  );
}
