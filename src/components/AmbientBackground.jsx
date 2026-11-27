// نور محیطی فیروزه‌ای/بنفش پشت تمام صفحات (فقط تزئینی)
export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient__blob ambient__blob--cyan" />
      <span className="ambient__blob ambient__blob--purple" />
      <span className="ambient__blob ambient__blob--blue" />
    </div>
  );
}
