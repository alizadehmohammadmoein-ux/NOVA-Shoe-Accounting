import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import SalesLineChart from '../components/SalesLineChart';
import CategoryDonut from '../components/CategoryDonut';
import MonthlyReport from '../components/MonthlyReport';
import RecentActivity from '../components/RecentActivity';
import SystemStatus from '../components/SystemStatus';
import { stats, user } from '../data/mockData';

export default function Dashboard({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main">
        <Header title="نمای کلی" onMenu={() => setMenuOpen(true)} theme={theme} onToggleTheme={onToggleTheme} />

        <section className="glass glass-panel welcome reveal" aria-label="خوش‌آمدگویی">
          <div>
            <h2 className="welcome__title">
              سلام {user.name.split(' ')[0]}، <span>گزارش امروز فروشگاه</span>
            </h2>
            <p className="welcome__desc">
              خلاصهٔ گردش فروش، خرید و موجودی کالاهای فروشگاه در یک نگاه.
            </p>
          </div>
          <span className="welcome__chip">
            <CalendarDays size={16} aria-hidden="true" />
            دوشنبه ۹ آذر ۱۴۰۵
          </span>
        </section>

        <section className="stat-grid" aria-label="آمار کلیدی">
          {stats.map((stat, index) => <StatCard key={stat.id} stat={stat} index={index + 1} />)}
        </section>

        <div className="row">
          <div className="col-8"><SalesLineChart /></div>
          <div className="col-4"><CategoryDonut /></div>
        </div>

        <div className="row">
          <div className="col-12"><MonthlyReport /></div>
        </div>

        <div className="row">
          <div className="col-8"><RecentActivity /></div>
          <div className="col-4"><SystemStatus /></div>
        </div>
      </main>
    </div>
  );
}
