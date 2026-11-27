import {
  LayoutDashboard,
  ShoppingBag,
  Receipt,
  Boxes,
  Truck,
  Users,
  BarChart3,
  Settings,
  X,
} from 'lucide-react';
import Logo from './Logo';

const items = [
  { id: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { id: 'sales', label: 'فروش', icon: ShoppingBag },
  { id: 'invoices', label: 'فاکتورها', icon: Receipt },
  { id: 'inventory', label: 'کالاها و موجودی', icon: Boxes },
  { id: 'purchases', label: 'خریدها', icon: Truck },
  { id: 'customers', label: 'مشتریان', icon: Users },
  { id: 'reports', label: 'گزارش‌ها', icon: BarChart3 },
  { id: 'settings', label: 'تنظیمات', icon: Settings },
];

// آیتم‌ها صرفاً نمایشی‌اند؛ فقط «نمای کلی» فعال است.
export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`drawer-overlay ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar glass ${open ? 'is-open' : ''}`} aria-label="منوی اصلی">
        <div className="sidebar__brand" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo />
          <button className="icon-btn topbar__menu" onClick={onClose} aria-label="بستن منو">
            <X size={20} />
          </button>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <p className="nav__label">منو</p>
          <ul className="nav">
            {items.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  className="nav-item"
                  aria-current={id === 'overview' ? 'page' : undefined}
                >
                  <Icon size={20} strokeWidth={1.75} />
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar__note">
          <strong>نسخهٔ نمایشی ۰٫۱</strong>
          تمام داده‌ها آزمایشی هستند و به سرور متصل نیستند.
        </div>
      </aside>
    </>
  );
}
