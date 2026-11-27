import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import AmbientBackground from '../components/AmbientBackground';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import SalesLineChart from '../components/SalesLineChart';
import CategoryDonut from '../components/CategoryDonut';
import RecentActivity from '../components/RecentActivity';
import SystemStatus from '../components/SystemStatus';
import { stats, user } from '../data/mockData';

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  // بستن منوی کشویی با Esc
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <AmbientBackground />
      <div className="app">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        <main className="main">
          <Header title="نمای کلی" onMenu={() => setMenuOpen(true)} />

          <section className="glass glass-panel welcome reveal" aria-label="خوش‌آمدگویی">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="welcome__title">
                سلام {user.name.split(' ')[0]}، <span>فروشگاه امروز در مسیر درستی است</span>
              </h2>
              <p className="welcome__desc">
                خلاصهٔ فروش، فاکتورها و موجودی کفش‌های فروشگاه را یکجا ببینید.
              </p>
            </div>
            <span className="welcome__chip">
              <CalendarDays size={16} aria-hidden="true" />
              جمعه ۶ آذر ۱۴۰۵
            </span>
          </section>

          <section className="stat-grid" aria-label="آمار کلیدی">
            {stats.map((s, i) => (
              <StatCard key={s.id} stat={s} index={i + 1} />
            ))}
          </section>

          <div className="row">
            <div className="col-8"><SalesLineChart /></div>
            <div className="col-4"><CategoryDonut /></div>
          </div>

          <div className="row">
            <div className="col-8"><RecentActivity /></div>
            <div className="col-4"><SystemStatus /></div>
          </div>
        </main>

      </div>
    </>
  );
}
