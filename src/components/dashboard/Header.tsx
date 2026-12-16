import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from 'lucide-react';
import type { NotificationItem } from '../../data/dashboardData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  pageTitle: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigateSettings: () => void;
  onSignOut: () => void;
}

export function Header({
  pageTitle,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  notifications,
  onMarkAllRead,
  onNavigateSettings,
  onSignOut,
}: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0A0A0A]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left: Mobile menu + Brand (mobile) + Page title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-white/80 hover:bg-[#1B1B1F] hover:text-white lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 lg:hidden">
          <BrandLogo className="h-4 w-4 text-white" />
        </div>

        <div className="min-w-0">
          <h1 className="truncate text-[15px] sm:text-[16px] font-semibold tracking-[-0.015em] text-white">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Right: Search + Notifications + Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Search bar */}
        <div className="relative hidden sm:block w-[220px] md:w-[270px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B6B75]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter restaurants or insights..."
            aria-label="Filter dashboard content"
            className="h-9 w-full rounded-[10px] border border-white/[0.08] bg-[#121215] pl-8.5 pr-3 text-[13px] text-white placeholder:text-[#6B6B75] transition-colors hover:border-white/[0.14] focus:border-white/30 focus:bg-[#16161B] focus:outline-none"
          />
        </div>

        {/* Notifications dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-[#C4C4CE] transition-colors hover:border-white/20 hover:bg-[#1B1B1F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} unread notifications`}
                className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
            )}
          </button>

          {notifOpen && (
            <div
              role="dialog"
              aria-label="Notifications list"
              className="absolute right-0 mt-2 w-[310px] sm:w-[340px] rounded-[14px] border border-white/[0.1] bg-[#0F0F12] p-2 shadow-2xl"
            >
              <div className="flex items-center justify-between px-2.5 py-2 border-b border-white/[0.06]">
                <span className="text-[13px] font-semibold text-white">
                  Notifications
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#8E8E98] hover:text-white cursor-pointer"
                  >
                    <Check className="h-3 w-3" />
                    Mark all read
                  </button>
                ) : (
                  <span className="text-[11.5px] text-[#6B6B75]">All caught up</span>
                )}
              </div>

              <ul className="mt-1.5 max-h-[280px] space-y-1 overflow-y-auto">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`rounded-[10px] px-2.5 py-2 transition-colors ${
                      item.unread
                        ? 'bg-white/[0.04] border border-white/[0.06]'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[12.5px] font-medium text-white leading-snug">
                        {item.title}
                      </p>
                      <span className="shrink-0 text-[11px] text-[#6B6B75]">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#8E8E98] leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-expanded={profileOpen}
            aria-label="User profile menu"
            className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-white/[0.08] bg-[#121215] pl-1.5 pr-2.5 text-left transition-colors hover:border-white/20 hover:bg-[#1B1B1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 cursor-pointer"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-white text-[11px] font-semibold text-[#0A0A0A]">
              AR
            </span>
            <span className="hidden md:block text-[12.5px] font-medium text-white">
              Alex Rivera
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#7B7B86]" />
          </button>

          {profileOpen && (
            <div
              role="menu"
              aria-label="Profile options"
              className="absolute right-0 mt-2 w-[220px] rounded-[14px] border border-white/[0.1] bg-[#0F0F12] p-1.5 shadow-2xl"
            >
              <div className="border-b border-white/[0.06] px-2.5 py-2 mb-1">
                <p className="text-[13px] font-medium text-white">Alex Rivera</p>
                <p className="text-[11.5px] text-[#7B7B86] truncate">
                  alex@fernwood.co · Ops Lead
                </p>
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  onNavigateSettings();
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[12.5px] text-[#D4D4DC] transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
              >
                <User className="h-3.5 w-3.5 text-[#8E8E98]" />
                Account Profile
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  onNavigateSettings();
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[12.5px] text-[#D4D4DC] transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
              >
                <Settings className="h-3.5 w-3.5 text-[#8E8E98]" />
                Workspace Settings
              </button>

              <div className="my-1 h-px bg-white/[0.06]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  onSignOut();
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[12.5px] text-red-400 transition-colors hover:bg-red-500/10 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
