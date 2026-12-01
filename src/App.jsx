import { useEffect, useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [view, setView] = useState('login');
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('nova-theme') || 'dark'; } catch { return 'dark'; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('nova-theme', theme); } catch { /* storage may be unavailable */ }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  return view === 'login'
    ? <Login theme={theme} onToggleTheme={toggleTheme} onLogin={() => setView('dashboard')} />
    : <Dashboard theme={theme} onToggleTheme={toggleTheme} />;
}
