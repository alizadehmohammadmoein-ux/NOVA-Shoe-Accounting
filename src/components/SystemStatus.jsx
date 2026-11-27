import { ShieldCheck } from 'lucide-react';
import { systemStatus } from '../data/mockData';

export default function SystemStatus() {
  return (
    <section className="glass glass-panel reveal" style={{ '--i': 8 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">وضعیت سیستم</h2>
          <p className="panel-sub">همه چیز در وضعیت پایدار است</p>
        </div>
        <span className="cell-ico tone-success" aria-hidden="true" style={{ width: 40, height: 40 }}>
          <ShieldCheck size={20} />
        </span>
      </div>

      <ul className="status-list">
        {systemStatus.map(({ id, icon: Icon, name, note, tone, state, meter }) => (
          <li key={id} className={`tone-${tone}`}>
            <div className="status-item__row">
              <Icon size={18} color="var(--text-secondary)" aria-hidden="true" />
              <span className="status-item__name">{name}</span>
              <span className="badge" style={{ gap: 8 }}>
                <span className="pulse" aria-hidden="true" />
                {state}
              </span>
            </div>
            {meter != null ? <div className="meter" role="presentation"><i style={{ '--v': `${meter}%` }} /></div> : null}
            <span className="cell-sub" style={{ marginTop: 6 }}>{note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
