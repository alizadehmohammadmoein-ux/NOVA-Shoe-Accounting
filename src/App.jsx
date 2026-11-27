import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// بدون Router: فقط جابه‌جایی نمایشی بین دو صفحهٔ کانسپت.
export default function App() {
  const [view, setView] = useState('login');
  return view === 'login' ? <Login onLogin={() => setView('dashboard')} /> : <Dashboard />;
}
