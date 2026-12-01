import { activities } from '../data/mockData';
import { toFa } from '../utils/format';

export default function RecentActivity() {
  return (
    <section className="glass glass-panel reveal" style={{ '--i': 7 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">فعالیت‌های اخیر</h2>
          <p className="panel-sub">آخرین رویدادهای فروشگاه (داده آزمایشی)</p>
        </div>
        <button type="button" className="link">مشاهدهٔ همه</button>
      </div>

      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th>رویداد</th>
              <th>طرف حساب</th>
              <th>مبلغ (تومان)</th>
              <th>وضعیت</th>
              <th>زمان</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((a) => {
              const Icon = a.icon;
              return (
                <tr key={a.id}>
                  <td>
                    <div className="cell-main">
                      <span className={`cell-ico tone-${a.tone}`} aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span>
                        {a.title}
                        <span className="cell-sub">{a.detail}</span>
                      </span>
                    </div>
                  </td>
                  <td>{a.party}</td>
                  <td className="num numeric-cell">{toFa(a.amount)}</td>
                  <td><span className={`badge tone-${a.statusTone}`}>{a.status}</span></td>
                  <td style={{ color: 'var(--text-secondary)' }}>{a.time}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
