import { useEffect, useState } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/dashboard/DashboardPage';

function isLoginRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/login' ||
    window.location.hash === '#/login'
  );
}

export function App() {
  const [showLogin, setShowLogin] = useState<boolean>(isLoginRoute);

  useEffect(() => {
    const syncRoute = () => {
      setShowLogin(isLoginRoute());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleSignOut = () => {
    window.location.hash = '#/login';
    setShowLogin(true);
  };

  if (showLogin) {
    return <LoginPage />;
  }

  return <DashboardPage onSignOut={handleSignOut} />;
}

export default App;
