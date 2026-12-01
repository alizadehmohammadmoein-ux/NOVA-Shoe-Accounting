import { useMemo, useState } from 'react';
import { months, salesTrend } from '../data/mockData';
import { toFa } from '../utils/format';

const WIDTH = 760;
const HEIGHT = 286;
const PLOT = { left: 22, right: 664, top: 24, bottom: 220 };

const periods = {
  year: { label: '۱۲ ماه', labels: months, sales: salesTrend.sales, purchases: salesTrend.purchases },
  half: { label: '۶ ماه', labels: months.slice(-6), sales: salesTrend.sales.slice(-6), purchases: salesTrend.purchases.slice(-6) },
  month: {
    label: '۳۰ روز',
    labels: ['۱', '۵', '۱۰', '۱۵', '۲۰', '۲۵', '۳۰'],
    sales: salesTrend.dailySales,
    purchases: salesTrend.dailyPurchases,
  },
};

function niceStep(maximum) {
  const rough = maximum / 4;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(rough, 1)));
  const normalized = rough / magnitude;
  const factor = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  return factor * magnitude;
}

function makePoints(values, min, max) {
  const step = (PLOT.right - PLOT.left) / Math.max(values.length - 1, 1);
  return values.map((value, index) => ({
    x: PLOT.right - index * step,
    y: PLOT.bottom - ((value - min) / (max - min || 1)) * (PLOT.bottom - PLOT.top),
    value,
  }));
}

function linePath(points) {
  if (!points.length) return '';
  return points.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
}

function areaPath(points) {
  if (!points.length) return '';
  return `${linePath(points)} L ${points[points.length - 1].x} ${PLOT.bottom} L ${points[0].x} ${PLOT.bottom} Z`;
}

export default function SalesLineChart() {
  const [range, setRange] = useState('year');
  const period = periods[range];
  const chart = useMemo(() => {
    const values = [...period.sales, ...period.purchases];
    const rawMax = Math.max(...values, 1);
    const step = niceStep(rawMax);
    const max = step * 4;
    const ticks = Array.from({ length: 5 }, (_, i) => step * i);
    const sales = makePoints(period.sales, 0, max);
    const purchases = makePoints(period.purchases, 0, max);
    return { max, ticks, sales, purchases };
  }, [period, range]);

  const salesTotal = period.sales.reduce((sum, value) => sum + value, 0);
  const purchaseTotal = period.purchases.reduce((sum, value) => sum + value, 0);
  const yFor = (value) => PLOT.bottom - (value / chart.max) * (PLOT.bottom - PLOT.top);

  return (
    <section className="glass glass-panel reveal report-chart" style={{ '--i': 5 }}>
      <div className="panel-head report-chart__head">
        <div>
          <h2 className="panel-title">روند فروش و خرید</h2>
          <p className="panel-sub">مبالغ ثبت‌شده در دورهٔ انتخابی · میلیون تومان</p>
        </div>
        <div className="segmented" role="group" aria-label="بازهٔ گزارش">
          {[
            ['year', 'سال'],
            ['half', '۶ ماه'],
            ['month', '۳۰ روز'],
          ].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={range === id} onClick={() => setRange(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-summary" aria-label="جمع مبالغ دوره">
        <div className="chart-summary__item">
          <span className="chart-summary__dot chart-summary__dot--sales" />
          <span className="chart-summary__label">جمع فروش</span>
          <strong className="num">{toFa(salesTotal)} <small>میلیون</small></strong>
        </div>
        <div className="chart-summary__item">
          <span className="chart-summary__dot chart-summary__dot--purchase" />
          <span className="chart-summary__label">جمع خرید</span>
          <strong className="num">{toFa(purchaseTotal)} <small>میلیون</small></strong>
        </div>
        <span className="chart-summary__period">{period.label}</span>
      </div>

      <svg
        className="chart report-chart__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`مقایسه روند فروش و خرید برای ${period.label}`}
        style={{ direction: 'ltr' }}
      >
        <g className="chart__grid">
          {chart.ticks.map((tick) => (
            <g key={tick}>
              <line x1={PLOT.left} x2={PLOT.right} y1={yFor(tick)} y2={yFor(tick)} />
              <text className="chart__y-label" x="748" y={yFor(tick) + 4} textAnchor="end">{toFa(tick)}</text>
            </g>
          ))}
        </g>

        <path className="chart__area chart__area--sales" d={areaPath(chart.sales)} />
        <path className="chart__line chart__line--sales" d={linePath(chart.sales)} />
        <path className="chart__line chart__line--purchases" d={linePath(chart.purchases)} />

        {chart.sales.map((point, index) => (
          <circle key={`sales-${index}`} className="chart__point chart__point--sales" cx={point.x} cy={point.y} r="3.2">
            <title>{`${period.labels[index]} · فروش: ${toFa(point.value)} میلیون تومان`}</title>
          </circle>
        ))}
        {chart.purchases.map((point, index) => (
          <circle key={`purchase-${index}`} className="chart__point chart__point--purchases" cx={point.x} cy={point.y} r="2.8">
            <title>{`${period.labels[index]} · خرید: ${toFa(point.value)} میلیون تومان`}</title>
          </circle>
        ))}

        <g className="chart__axis">
          {period.labels.map((label, index) => (
            <text key={`${label}-${index}`} x={chart.sales[index].x} y={HEIGHT - 18} textAnchor="middle">
              {label}
            </text>
          ))}
        </g>
      </svg>
      <p className="chart-footnote">مقادیر نمودار نمونه‌اند و برای نمایش عملکرد رابط استفاده می‌شوند.</p>
    </section>
  );
}
