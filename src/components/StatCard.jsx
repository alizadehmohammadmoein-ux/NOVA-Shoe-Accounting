import { TrendingUp, TrendingDown } from 'lucide-react';
import { smoothPath, toPoints } from '../utils/chart';
import { toFa, toFaDecimal } from '../utils/format';

function Sparkline({ values, color }) {
  const points = toPoints(values, { width: 96, height: 32, padY: 3, rtl: false });
  return (
    <svg className="spark" viewBox="0 0 96 32" aria-hidden="true" style={{ direction: 'ltr' }}>
      <path d={smoothPath(points)} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function StatCard({ stat, index = 0 }) {
  const { label, value, decimals, unit, change, tone, icon: Icon, spark } = stat;
  const positive = change >= 0;
  const ChangeIcon = positive ? TrendingUp : TrendingDown;

  return (
    <article className="glass glass-card interactive stat reveal" style={{ '--i': index, '--tone': `var(--tone-${tone})` }}>
      <div className="stat__top">
        <span className="stat__label">{label}</span>
        <span className="stat__icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
      </div>
      <div className="stat__value num">
        {decimals ? toFaDecimal(value, decimals) : toFa(value)}
        <span className="stat__unit">{unit}</span>
      </div>
      <div className="stat__bottom">
        <span className={`badge ${positive ? 'tone-success' : 'tone-warning'}`}>
          <ChangeIcon size={13} aria-hidden="true" />
          <span className="num">{toFaDecimal(Math.abs(change), 1)}٪</span>
          <span className="sr-only">{positive ? 'افزایش' : 'کاهش'}</span>
          <span className="stat__comparison">نسبت به دورهٔ قبل</span>
        </span>
        <Sparkline values={spark} color="var(--tone)" />
      </div>
    </article>
  );
}
