import { monthlyReport } from '../data/mockData';
import { toFa } from '../utils/format';

export default function MonthlyReport() {
  const totals = monthlyReport.reduce((result, row) => ({
    sales: result.sales + row.sales,
    purchases: result.purchases + row.purchases,
    salesInvoices: result.salesInvoices + row.salesInvoices,
    purchaseInvoices: result.purchaseInvoices + row.purchaseInvoices,
  }), { sales: 0, purchases: 0, salesInvoices: 0, purchaseInvoices: 0 });

  return (
    <section className="glass glass-panel reveal monthly-report" style={{ '--i': 7 }}>
      <div className="panel-head">
        <div>
          <h2 className="panel-title">گزارش خلاصهٔ ماهانه</h2>
          <p className="panel-sub">مقایسهٔ گردش فروش و خرید در شش ماه اخیر · مبالغ به میلیون تومان</p>
        </div>
        <span className="report-period">شش ماه اخیر</span>
      </div>

      <div className="table-scroll">
        <table className="table monthly-table">
          <thead>
            <tr>
              <th>ماه</th>
              <th className="numeric-cell">مبلغ فروش</th>
              <th className="numeric-cell">مبلغ خرید</th>
              <th className="numeric-cell">فاکتور فروش</th>
              <th className="numeric-cell">فاکتور خرید</th>
            </tr>
          </thead>
          <tbody>
            {monthlyReport.map((row) => (
              <tr key={row.month}>
                <td className="monthly-table__month">{row.month}</td>
                <td className="num numeric-cell">{toFa(row.sales)}</td>
                <td className="num numeric-cell">{toFa(row.purchases)}</td>
                <td className="num numeric-cell">{toFa(row.salesInvoices)}</td>
                <td className="num numeric-cell">{toFa(row.purchaseInvoices)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th>جمع دوره</th>
              <th className="num numeric-cell">{toFa(totals.sales)}</th>
              <th className="num numeric-cell">{toFa(totals.purchases)}</th>
              <th className="num numeric-cell">{toFa(totals.salesInvoices)}</th>
              <th className="num numeric-cell">{toFa(totals.purchaseInvoices)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
