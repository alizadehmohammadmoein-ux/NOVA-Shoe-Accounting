import { Menu, Search, Bell, Sun, Moon } from 'lucide-react';
import { user } from '../data/mockData';

export default function Header({ title, onMenu, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <button className="icon-btn topbar__menu" onClick={onMenu} aria-label="باز کردن منو">
        <Menu size={20} />
      </button>

      <h1 className="topbar__title">{title}</h1>
      <div className="topbar__spacer" />

      <div className="search">
        <span className="input-wrap__icon" aria-hidden="true">
          <Search size={18} />
        </span>
        <input
          className="input"
          type="search"
          placeholder="جست‌وجوی فاکتور، کالا، مشتری…"
          aria-label="جست‌وجو"
        />
      </div>

      <button className="icon-btn" onClick={onToggleTheme} aria-label="تغییر پوسته">
        {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
      </button>

      <button className="icon-btn" aria-label="اعلان‌ها">
        <Bell size={20} />
        <span className="icon-btn__dot" />
      </button>

      <button className="profile" aria-label="پروفایل کاربر">
        <span className="avatar">{user.initial}</span>
        <span className="profile__meta">
          <span className="profile__name">{user.name}</span>
          <span className="profile__role">{user.role}</span>
        </span>
      </button>
    </header>
  );
}
