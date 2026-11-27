import { categories } from '../data/mockData';
import { toFa } from '../utils/format';

const R = 70;
const C = 2 * Math.PI * R;
const GAP = 3; // فاصلهٔ بین قطعه‌ها

export default function CategoryDonut() {
  const total = categories.reduce((s, c) => s + c.value, 0);
  let acc = 0;

  return (
    <section className="glass glass-panel reveal" style={{ '--i': 6 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">سهم دسته‌بندی‌ها</h2>
          <p className="panel-sub">درصد فروش به تفکیک نوع کفش</p>
        </div>
      </div>

      <div className="donut-wrap">
        <svg viewBox="0 0 200 200" className="chart" role="img" aria-label="نمودار دایره‌ای سهم دسته‌بندی‌های فروش">
          <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="18" />
          <g transform="rotate(-90 100 100)">
            {categories.map((c) => {
              const len = (c.value / total) * C;
              const el = (
                <circle
                  key={c.name}
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke={c.color}
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.max(len - GAP, 1)} ${C}`}
                  strokeDashoffset={-acc}
                />
              );
              acc += len;
              return el;
            })}
          </g>
        </svg>
        <div className="donut__center">
          <strong className="num">{toFa(total)}٪</strong>
          <span>کل فروش</span>
        </div>
      </div>

      <ul className="donut-legend">
        {categories.map((c) => (
          <li key={c.name}>
            <i style={{ '--c': c.color }} />
            <span>{c.name}</span>
            <b className="num">{toFa(c.value)}٪</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
