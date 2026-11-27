import { useState } from 'react';
import { months, salesTrend } from '../data/mockData';
import { smoothPath, toPoints } from '../utils/chart';
import { toFa } from '../utils/format';

const W = 640;
const H = 260;
const PLOT = { left: 40, right: 632, top: 16, bottom: 224 };
const MIN = 200;
const MAX = 700;
const TICKS = [200, 300, 400, 500, 600, 700];

// نمودار خطی SVG؛ محور زمان از چپ به راست تا رشد به‌صورت صعودی خوانده شود (قرارداد رایج داشبوردهای مالی).
export default function SalesLineChart() {
  const [range, setRange] = useState('year');

  const geo = {
    width: PLOT.right - PLOT.left,
    height: PLOT.bottom - PLOT.top,
    min: MIN,
    max: MAX,
    rtl: false,
  };
  const shift = (p) => ({ x: p.x + PLOT.left, y: p.y + PLOT.top });
  const current = toPoints(salesTrend.current, geo).map(shift);
  const previous = toPoints(salesTrend.previous, geo).map(shift);

  const line = smoothPath(current);
  const area = `${line} L ${current[current.length - 1].x} ${PLOT.bottom} L ${current[0].x} ${PLOT.bottom} Z`;
  const yOf = (v) => PLOT.top + geo.height - ((v - MIN) / (MAX - MIN)) * geo.height;
  const last = current[current.length - 1];

  return (
    <section className="glass glass-panel reveal" style={{ '--i': 5 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">روند فروش</h2>
          <p className="panel-sub">فروش ماهانه به میلیون تومان (داده آزمایشی)</p>
        </div>
        <div className="segmented" role="group" aria-label="بازهٔ زمانی">
          {[
            ['year', 'سال'],
            ['half', '۶ ماه'],
            ['month', 'ماه'],
          ].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={range === id} onClick={() => setRange(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="legend">
        <span><i style={{ '--c': 'var(--cyan)' }} />امسال</span>
        <span><i style={{ '--c': 'rgba(255,255,255,.3)' }} />سال قبل</span>
      </div>

      <svg
        className="chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="نمودار خطی روند فروش ماهانه، با رشد پیوسته نسبت به سال قبل"
        style={{ direction: 'ltr' }}
      >
        <defs>
          <linearGradient id="nova-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#36D6E8" />
            <stop offset="0.55" stopColor="#579BFF" />
            <stop offset="1" stopColor="#8B7CFF" />
          </linearGradient>
          <linearGradient id="nova-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#579BFF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#579BFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="chart__grid">
          {TICKS.map((t) => (
            <line key={t} x1={PLOT.left} x2={PLOT.right} y1={yOf(t)} y2={yOf(t)} />
          ))}
        </g>

        <g className="chart__axis">
          {TICKS.map((t) => (
            <text key={t} x={0} y={yOf(t) + 4} textAnchor="start">{toFa(t)}</text>
          ))}
          {months.map((m, i) => (
            <text key={m} x={current[i].x} y={H - 4} textAnchor="middle">{m}</text>
          ))}
        </g>

        <path className="chart__area" d={area} fill="url(#nova-area)" />
        <path className="chart__line chart__line--ghost" d={smoothPath(previous)} />
        <path className="chart__line" d={line} pathLength="1" />

        <circle cx={last.x} cy={last.y} r="9" fill="#8B7CFF" opacity="0.25" />
        <circle cx={last.x} cy={last.y} r="4.5" fill="#F4F7FC" stroke="#8B7CFF" strokeWidth="2" />
      </svg>
    </section>
  );
}
