import { useCallback, useEffect, useState } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/dashboard/DashboardPage';
import type { NavSectionId } from './data/dashboardData';
import { fetchAuthSession, logoutSession } from './lib/authClient';

type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated';

const PATH_TO_SECTION: Record<string, NavSectionId> = {
  '/': 'dashboard',
  '/dashboard': 'dashboard',
  '/demand-analytics': 'demand',
  '/customer-analytics': 'customers',
  '/restaurant-analytics': 'restaurants',
  '/delivery-analytics': 'delivery',
  '/demand-forecasting': 'forecasting',
  '/reports': 'reports',
  '/settings': 'settings',
};

const SECTION_TO_PATH: Record<NavSectionId, string> = {
  dashboard: '/',
  demand: '/demand-analytics',
  customers: '/customer-analytics',
  restaurants: '/restaurant-analytics',
  delivery: '/delivery-analytics',
  forecasting: '/demand-forecasting',
  reports: '/reports',
  settings: '/settings',
};

function getSectionFromLocation(): NavSectionId {
  if (typeof window === 'undefined') return 'dashboard';
  const pathname = window.location.pathname.toLowerCase();
  return PATH_TO_SECTION[pathname] ?? 'dashboard';
}

function isLoginPath(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname.toLowerCase() === '/login' ||
    window.location.hash === '#/login'
  );
}

export function App() {
  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
  const [activeSection, setActiveSection] = useState<NavSectionId>(
    getSectionFromLocation
  );

  const verifySession = useCallback(async () => {
    const session = await fetchAuthSession();
    if (session.authenticated) {
      setAuthStatus('authenticated');
      if (isLoginPath()) {
        window.history.replaceState(null, '', '/');
        setActiveSection('dashboard');
      }
    } else {
      setAuthStatus('unauthenticated');
      if (!isLoginPath()) {
        window.history.replaceState(null, '', '/login');
      }
    }
  }, []);

  useEffect(() => {
    void verifySession();
  }, [verifySession]);

  useEffect(() => {
    const handleRouteSync = () => {
      if (authStatus === 'unauthenticated') {
        if (!isLoginPath()) {
          window.history.replaceState(null, '', '/login');
        }
        return;
      }

      if (authStatus === 'authenticated') {
        if (isLoginPath()) {
          window.history.replaceState(null, '', '/');
          setActiveSection('dashboard');
        } else {
          setActiveSection(getSectionFromLocation());
        }
        // Re-verify session on history navigation so Back button after logout cannot bypass auth
        void verifySession();
      }
    };

    window.addEventListener('popstate', handleRouteSync);
    window.addEventListener('hashchange', handleRouteSync);
    return () => {
      window.removeEventListener('popstate', handleRouteSync);
      window.removeEventListener('hashchange', handleRouteSync);
    };
  }, [authStatus, verifySession]);

  const handleLoginSuccess = () => {
    setAuthStatus('authenticated');
    setActiveSection('dashboard');
    window.history.replaceState(null, '', '/');
  };

  const handleSectionChange = (section: NavSectionId) => {
    setActiveSection(section);
    const nextPath = SECTION_TO_PATH[section] ?? '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const handleSignOut = async () => {
    await logoutSession();
    setAuthStatus('unauthenticated');
    setActiveSection('dashboard');
    window.history.replaceState(null, '', '/login');
  };

  if (authStatus === 'checking') {
    return (
      <div className="min-h-screen w-full bg-[#050505] text-white flex items-center justify-center">
        <div className="flex items-center gap-2.5 text-[13px] text-[#8E8E98]">
          <span className="h-2 w-2 rounded-full bg-white/70 animate-pulse" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <DashboardPage
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      onSignOut={() => {
        void handleSignOut();
      }}
    />
  );
}

export default App;
