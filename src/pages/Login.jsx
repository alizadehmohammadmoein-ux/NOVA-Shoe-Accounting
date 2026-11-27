import { useState } from 'react';
import { User, Lock, Eye, EyeOff, Check, LogIn } from 'lucide-react';
import Logo from '../components/Logo';
import AmbientBackground from '../components/AmbientBackground';

// فرم ورود فقط نمایشی است؛ هیچ احراز هویت واقعی انجام نمی‌شود.
export default function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <>
      <AmbientBackground />
      <main className="login">
        <section className="glass login-card reveal" aria-labelledby="login-title">
          <header className="login-card__head">
            <Logo />
            <div>
              <h1 id="login-title" className="login-card__title">خوش آمدید</h1>
              <p className="login-card__desc">برای مدیریت حساب‌های فروشگاه کفش وارد شوید.</p>
            </div>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field">
              <label className="field__label" htmlFor="username">نام کاربری یا ایمیل</label>
              <div className="input-wrap">
                <span className="input-wrap__icon" aria-hidden="true"><User size={18} /></span>
                <input id="username" className="input" type="text" placeholder="sara@nova.shop" autoComplete="username" dir="ltr" style={{ textAlign: 'start' }} />
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="password">رمز عبور</label>
              <div className="input-wrap">
                <span className="input-wrap__icon" aria-hidden="true"><Lock size={18} /></span>
                <input id="password" className="input" type={showPassword ? 'text' : 'password'} placeholder="••••••••" autoComplete="current-password" dir="ltr" style={{ textAlign: 'start' }} />
                <button
                  type="button"
                  className="input-wrap__action"
                  onClick={() => setShowPassword((v) => !v)}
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
              <button type="button" className="link">فراموشی رمز؟</button>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              <LogIn size={18} aria-hidden="true" />
              ورود
            </button>
          </form>
        </section>

        <span className="login__badge">نسخهٔ نمایشی · بدون اتصال به سرور</span>
        <p className="login__footer">© NOVA · طراحی کانسپت نرم‌افزار حسابداری فروشگاه کفش</p>
      </main>
    </>
  );
}
