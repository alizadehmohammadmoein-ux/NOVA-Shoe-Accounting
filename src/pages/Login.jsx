import { useState } from 'react';
import { User, Lock, Eye, EyeOff, Check, LogIn, Sun, Moon } from 'lucide-react';
import Logo from '../components/Logo';

// فرم ورود نمایشی است؛ در این کانسپت احراز هویت واقعی انجام نمی‌شود.
export default function Login({ onLogin, theme, onToggleTheme }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin();
  };

  return (
    <main className="login login--standard">
      <button className="theme-toggle login-theme-toggle" onClick={onToggleTheme} aria-label="تغییر پوسته">
        {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <section className="glass login-card reveal" aria-labelledby="login-title">
        <header className="login-card__head">
          <Logo />
          <div>
            <h1 id="login-title" className="login-card__title">ورود به حساب کاربری</h1>
            <p className="login-card__desc">برای مدیریت امور مالی فروشگاه وارد شوید.</p>
          </div>
        </header>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field__label" htmlFor="username">نام کاربری</label>
            <div className="input-wrap">
              <span className="input-wrap__icon" aria-hidden="true"><User size={18} /></span>
              <input id="username" className="input" type="text" placeholder="نام کاربری یا ایمیل" autoComplete="username" />
            </div>
          </div>

          <div className="field">
            <label className="field__label" htmlFor="password">رمز عبور</label>
            <div className="input-wrap">
              <span className="input-wrap__icon" aria-hidden="true"><Lock size={18} /></span>
              <input id="password" className="input" type={showPassword ? 'text' : 'password'} placeholder="رمز عبور خود را وارد کنید" autoComplete="current-password" />
              <button
                type="button"
                className="input-wrap__action"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="login-form__row">
            <label className="check">
              <input type="checkbox" defaultChecked />
              <span className="check__box" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>
              مرا به خاطر بسپار
            </label>
            <button type="button" className="link">فراموشی رمز عبور</button>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            <LogIn size={18} aria-hidden="true" />
            ورود به سامانه
          </button>
        </form>
        <p className="login__demo-note">نسخهٔ نمایشی · اطلاعات ورود آزمایشی است</p>
      </section>
      <p className="login__footer">© NOVA · سامانهٔ حسابداری فروشگاه</p>
    </main>
  );
}
