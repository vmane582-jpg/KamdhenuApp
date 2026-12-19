import type { BusinessTotals, MiningDatabase, TabId } from '../types';
import { formatCurrency } from '../utils';

interface DashboardTabProps {
  db: MiningDatabase;
  totals: BusinessTotals;
  onNavigate: (tab: TabId) => void;
}

export function DashboardTab({ db, totals, onNavigate }: DashboardTabProps) {
  const recent = [
    ...db.trips.map((trip) => ({
      date: trip.date,
      title: `Trip · ${trip.vehicle}`,
      amount: trip.bill,
      key: `trip-${trip.id}`,
    })),
    ...db.diesel.map((entry) => ({
      date: entry.date,
      title: entry.type,
      amount: entry.amount,
      key: `diesel-${entry.id}`,
    })),
    ...db.payments.map((payment) => ({
      date: payment.date,
      title: `Payment · ${payment.company}`,
      amount: payment.amount,
      key: `payment-${payment.id}`,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Business Dashboard
      </h2>

      <div className="grid grid-cols-2 gap-[9px] min-[650px]:grid-cols-4">
        <div className="rounded-[13px] border border-line bg-card p-[13px]">
          <small className="text-[12px] text-muted">Total Trips</small>
          <b className="mt-1 block text-[20px] font-bold tabular-nums">
            {totals.trips}
          </b>
        </div>
        <div className="rounded-[13px] border border-line bg-card p-[13px]">
          <small className="text-[12px] text-muted">Total Brass</small>
          <b className="mt-1 block text-[20px] font-bold tabular-nums">
            {totals.brass.toFixed(2)}
          </b>
        </div>
        <div className="rounded-[13px] border border-line bg-card p-[13px]">
          <small className="text-[12px] text-muted">Total Billing</small>
          <b className="mt-1 block text-[20px] font-bold tabular-nums">
            {formatCurrency(totals.bill)}
          </b>
        </div>
        <div className="rounded-[13px] border border-line bg-card p-[13px]">
          <small className="text-[12px] text-muted">Balance*</small>
          <b className="mt-1 block text-[20px] font-bold tabular-nums">
            {formatCurrency(totals.balance)}
          </b>
        </div>
      </div>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <div className="flex justify-between gap-2.5 border-b border-line py-2">
          <span>Diesel Cost</span>
          <b className="tabular-nums">{formatCurrency(totals.diesel)}</b>
        </div>
        <div className="flex justify-between gap-2.5 py-2">
          <span>Payment Received</span>
          <b className="tabular-nums">{formatCurrency(totals.paid)}</b>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[9px]">
        <button
          type="button"
          onClick={() => onNavigate('trips')}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
        >
          ＋ Daily Trip
        </button>
        <button
          type="button"
          onClick={() => onNavigate('diesel')}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
        >
          ＋ Diesel Entry
        </button>
        <button
          type="button"
          onClick={() => onNavigate('payments')}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-btn-light px-[13px] py-[11px] font-bold text-brand"
        >
          ＋ Payment
        </button>
        <button
          type="button"
          onClick={() => onNavigate('reports')}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-btn-light px-[13px] py-[11px] font-bold text-brand"
        >
          View Reports
        </button>
      </div>

      <p className="my-3 rounded-[9px] border border-notice-line bg-notice-bg p-2.5 text-[12px] leading-[1.5]">
        *यह प्रारंभिक Balance = कुल Billing − दर्ज Diesel − प्राप्त Payment है। Royalty इसमें शामिल नहीं है क्योंकि कंपनी खुद भरती है। Excavator/Drill का Diesel अगर साझा है तो उसे Common में दर्ज करें; Company-wise बकाया में Common Diesel अपने-आप नहीं बाँटा जाएगा।
      </p>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Recent Entries</b>
        {recent.length > 0 ? (
          recent.map((item) => (
            <div
              key={item.key}
              className="flex justify-between gap-2.5 border-b border-line py-2 last:border-b-0"
            >
              <span>
                {item.date} · {item.title}
              </span>
              <b className="shrink-0 tabular-nums">
                {formatCurrency(item.amount)}
              </b>
            </div>
          ))
        ) : (
          <p className="my-2 text-[12px] text-muted">No entries yet.</p>
        )}
      </div>
    </section>
  );
}
