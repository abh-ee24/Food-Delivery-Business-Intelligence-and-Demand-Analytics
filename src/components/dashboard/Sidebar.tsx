import {
  Activity,
  Bike,
  ChevronLeft,
  ChevronRight,
  FileBarChart2,
  LayoutDashboard,
  Settings,
  Store,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import type { NavSectionId } from '../../data/dashboardData';
import { BrandLogo } from './BrandLogo';

export interface NavItemConfig {
  id: NavSectionId;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'demand', label: 'Demand Analytics', icon: TrendingUp },
  { id: 'customers', label: 'Customer Analytics', icon: Users },
  { id: 'restaurants', label: 'Restaurant Analytics', icon: Store },
  { id: 'delivery', label: 'Delivery Analytics', icon: Bike },
  { id: 'forecasting', label: 'Demand Forecasting', icon: Activity },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: NavSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.08] bg-[#0A0A0A] transition-all duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-[76px]' : 'lg:w-[256px]'} w-[256px] shrink-0`}
      >
        {/* Brand header */}
        <div
          className={`flex h-16 items-center border-b border-white/[0.06] px-4 ${
            collapsed ? 'lg:justify-center lg:px-2' : 'justify-between'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.1] bg-[#121215] text-white">
              <BrandLogo className="h-[17px] w-[17px]" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold tracking-[-0.015em] text-white">
                  Fernwood
                </p>
                <p className="truncate text-[11px] text-[#7B7B86]">
                  Delivery BI
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#8E8E98] hover:bg-white/[0.06] hover:text-white lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-white/[0.08] bg-[#121215] text-[#8E8E98] transition-colors hover:border-white/20 hover:text-white cursor-pointer ${
              collapsed ? 'lg:hidden' : ''
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {!collapsed && (
            <p className="mb-2 px-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B6B75]">
              Analytics Suite
            </p>
          )}
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    title={collapsed ? item.label : undefined}
                    className={`group flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13.5px] font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 ${
                      collapsed ? 'lg:justify-center lg:px-0' : ''
                    } ${
                      isActive
                        ? 'bg-white text-[#0A0A0A] shadow-xs'
                        : 'text-[#8E8E98] hover:bg-[#141418] hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? 'text-[#0A0A0A]'
                          : 'text-[#7B7B86] group-hover:text-white'
                      }`}
                      strokeWidth={isActive ? 2.1 : 1.85}
                    />
                    {!collapsed && (
                      <span className="truncate tracking-[-0.01em]">
                        {item.label}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom collapse expand button when collapsed + environment status */}
        <div className="border-t border-white/[0.06] p-3">
          {collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="hidden lg:flex h-9 w-full items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-[#8E8E98] transition-colors hover:border-white/20 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <div className="rounded-[10px] border border-white/[0.06] bg-[#121215] px-3 py-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[#D4D4DC]">
                  Live Telemetry
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Synced
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#7B7B86]">
                4 active delivery zones
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
