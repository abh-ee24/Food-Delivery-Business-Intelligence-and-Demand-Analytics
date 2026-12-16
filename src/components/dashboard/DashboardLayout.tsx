import { useState, type ReactNode } from 'react';
import type { NavSectionId, NotificationItem } from '../../data/dashboardData';
import { Header } from './Header';
import { NAV_ITEMS, Sidebar } from './Sidebar';

interface DashboardLayoutProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSignOut: () => void;
  children: ReactNode;
}

export function DashboardLayout({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onSignOut,
  children,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection);
  const pageTitle = activeNav ? activeNav.label : 'Dashboard';

  return (
    <div className="min-h-screen w-full bg-[#050505] text-white flex">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={onSelectSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          pageTitle={pageTitle}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
          onNavigateSettings={() => onSelectSection('settings')}
          onSignOut={onSignOut}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
