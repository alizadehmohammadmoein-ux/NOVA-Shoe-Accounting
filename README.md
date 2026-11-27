# NOVA — کانسپت نرم‌افزار حسابداری فروشگاه کفش

نمونهٔ اولیهٔ بصری (UI Prototype) شامل **صفحهٔ ورود** و **داشبورد** با سبک Premium Dark Glassmorphism. در نمایش موبایل، محتوای صفحه بدون تأخیر انیمیشن ظاهر می‌شود.
بک‌اند، دیتابیس و احراز هویت واقعی وجود ندارد؛ همهٔ داده‌ها آزمایشی‌اند.

مشخصات کامل طراحی: [`DESIGN.md`](./DESIGN.md) · تصاویر خروجی: پوشهٔ [`screenshots/`](./screenshots)

## فناوری‌ها
React 18 · Vite 5 · Tailwind CSS 3 · Lucide React · فونت Vazirmatn (بستهٔ `@fontsource`، بدون نیاز به اینترنت در زمان اجرا)

## نصب و اجرا روی macOS

۱. Node.js (نسخهٔ ۱۸ یا بالاتر) را نصب کنید. اگر Homebrew دارید:
```bash
brew install node
node -v
```
۲. ZIP را باز کنید و در Terminal وارد پوشه شوید:
```bash
cd ~/Downloads/NOVA
```
۳. وابستگی‌ها را نصب و پروژه را اجرا کنید:
```bash
npm install
npm run dev
```
مرورگر روی `http://localhost:5173` باز می‌شود. دکمهٔ «ورود» بدون هیچ بررسی شما را به داشبورد می‌برد.

۴. ساخت نسخهٔ نهایی (اختیاری): `npm run build` ← خروجی در پوشهٔ `dist/`

## باز کردن در VS Code
```bash
code .
```
(اگر دستور `code` شناخته نشد: VS Code ← Cmd+Shift+P ← «Shell Command: Install 'code' command in PATH»)

## انتقال به GitHub
```bash
git init
git add .
git commit -m "NOVA initial concept"
git branch -M main
git remote add origin https://github.com/<username>/nova.git
git push -u origin main
```

## ساختار
```
NOVA/
├── public/favicon.svg
├── src/
│   ├── components/   Sidebar, Header, StatCard, SalesLineChart, CategoryDonut, RecentActivity, SystemStatus, Logo, AmbientBackground
│   ├── pages/        Login.jsx, Dashboard.jsx
│   ├── data/         mockData.js   ← داده‌های آزمایشی
│   ├── utils/        format.js (ارقام فارسی), chart.js (مسیر نمودارها)
│   ├── styles/       global.css    ← توکن‌های طراحی (CSS Variables) و استایل اجزا
│   ├── App.jsx, main.jsx
├── DESIGN.md · README.md · .gitignore · package.json · vite.config.js · tailwind.config.js
```

## تغییر رنگ و ظاهر
همهٔ رنگ‌ها، شعاع‌ها و سایه‌ها در بالای `src/styles/global.css` (بخش `:root`) تعریف شده‌اند؛ با تغییر آن‌ها کل رابط به‌روز می‌شود. نمودارها SVG دست‌نویس‌اند و کتابخانهٔ اضافه لازم ندارند.

## محدودیت‌ها
فقط کانسپت بصری است: بدون بک‌اند، دیتابیس، احراز هویت، منطق حسابداری یا انبارداری.
