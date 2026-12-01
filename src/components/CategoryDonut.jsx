import { categories } from '../data/mockData';
import { toFa } from '../utils/format';

const RADIUS = 68;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 4;

export default function CategoryDonut() {
  const total = categories.reduce((sum, category) => sum + category.value, 0);
  let offset = 0;

  return (
    <section className="glass glass-panel reveal category-panel" style={{ '--i': 6 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">ترکیب فروش گروه کالا</h2>
          <p className="panel-sub">سهم هر گروه از مبلغ فروش</p>
        </div>
      </div>

      <div className="donut-wrap">
        <svg viewBox="0 0 184 184" className="chart donut-chart" role="img" aria-label="نمودار سهم گروه‌های کالا از فروش">
          <circle cx="92" cy="92" r={RADIUS} fill="none" stroke="var(--chart-track)" strokeWidth="17" />
          <g transform="rotate(-90 92 92)">
            {categories.map((category) => {
              const length = (category.value / total) * CIRCUMFERENCE;
              const currentOffset = offset;
              offset += length;
              return (
                <circle
                  key={category.name}
                  cx="92"
                  cy="92"
                  r={RADIUS}
                  fill="none"
                  stroke={category.color}
                  strokeWidth="17"
                  strokeLinecap="butt"
                  strokeDasharray={`${Math.max(length - GAP, 0)} ${CIRCUMFERENCE}`}
                  strokeDashoffset={-currentOffset}
                >
                  <title>{`${category.name}: ${toFa(category.value)} درصد`}</title>
                </circle>
              );
            })}
          </g>
        </svg>
        <div className="donut__center">
          <strong className="num">{toFa(total)}٪</strong>
          <span>کل سهم فروش</span>
        </div>
      </div>

      <ul className="donut-legend">
        {categories.map((category) => (
          <li key={category.name}>
            <i style={{ '--c': category.color }} />
            <span>{category.name}</span>
            <b className="num">{toFa(category.value)}٪</b>
          </li>
        ))}
      </ul>
      <p className="chart-footnote">مبنای محاسبه: مبلغ فروش ثبت‌شده · دادهٔ آزمایشی</p>
    </section>
  );
}
