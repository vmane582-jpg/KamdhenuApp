import { useState } from 'react';
import type { MiningDatabase } from '../types';
import { exportReportCSV, formatCurrency, getToday } from '../utils';

interface ReportsTabProps {
  db: MiningDatabase;
}

const inputClass =
  'w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink';
const labelClass =
  'mb-[5px] mt-2.5 block text-[12px] font-semibold text-label';

interface AppliedFilter {
  from: string;
  to: string;
  company: string;
}

export function ReportsTab({ db }: ReportsTabProps) {
  const today = getToday();
  const [fromDate, setFromDate] = useState<string>(today);
  const [toDate, setToDate] = useState<string>(today);
  const [filterCompany, setFilterCompany] = useState<string>('');
  const [applied, setApplied] = useState<AppliedFilter>({
    from: today,
    to: today,
    company: '',
  });

  const activeCompany = db.companies.includes(filterCompany)
    ? filterCompany
    : '';
  const appliedCompany = db.companies.includes(applied.company)
    ? applied.company
    : '';

  const within = (date: string) =>
    (!applied.from || date >= applied.from) &&
    (!applied.to || date <= applied.to);

  const targetCompanies = appliedCompany ? [appliedCompany] : db.companies;

  const commonDiesel = db.diesel
    .filter((entry) => !entry.company && within(entry.date))
    .reduce((sum, entry) => sum + entry.amount, 0);

  const handleGenerate = () => {
    setApplied({
      from: fromDate,
      to: toDate,
      company: activeCompany,
    });
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">Reports</h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px] min-[650px]:grid min-[650px]:grid-cols-2 min-[650px]:gap-x-3">
        <div>
          <label className={labelClass} htmlFor="fromDate">
            From Date
          </label>
          <input
            id="fromDate"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="toDate">
            To Date
          </label>
          <input
            id="toDate"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="filterCompany">
            Company
          </label>
          <select
            id="filterCompany"
            value={activeCompany}
            onChange={(e) => setFilterCompany(e.target.value)}
            className={inputClass}
          >
            <option value="">All companies</option>
            {db.companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
      >
        Generate Report
      </button>

      <div>
        {targetCompanies.length === 0 && commonDiesel === 0 ? (
          <p className="my-3 text-[12px] text-muted">
            No records for selected filter.
          </p>
        ) : (
          <>
            {targetCompanies.map((company) => {
              const ts = db.trips.filter(
                (t) => t.company === company && within(t.date)
              );
              const ds = db.diesel.filter(
                (d) => d.company === company && within(d.date)
              );
              const ps = db.payments.filter(
                (p) => p.company === company && within(p.date)
              );

              const brass = ts.reduce((s, x) => s + x.brass, 0);
              const trips = ts.reduce((s, x) => s + x.count, 0);
              const bill = ts.reduce((s, x) => s + x.bill, 0);
              const diesel = ds.reduce((s, x) => s + x.amount, 0);
              const paid = ps.reduce((s, x) => s + x.amount, 0);

              return (
                <div
                  key={company}
                  className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]"
                >
                  <b className="block">{company}</b>
                  <div className="flex justify-between gap-2.5 border-b border-line py-2">
                    <span>Trips / Brass</span>
                    <b className="tabular-nums">
                      {trips} / {brass.toFixed(2)}
                    </b>
                  </div>
                  <div className="flex justify-between gap-2.5 border-b border-line py-2">
                    <span>Billing</span>
                    <b className="tabular-nums">{formatCurrency(bill)}</b>
                  </div>
                  <div className="flex justify-between gap-2.5 border-b border-line py-2">
                    <span>Diesel allocated to this company</span>
                    <b className="tabular-nums">{formatCurrency(diesel)}</b>
                  </div>
                  <div className="flex justify-between gap-2.5 border-b border-line py-2">
                    <span>Payment received</span>
                    <b className="tabular-nums">{formatCurrency(paid)}</b>
                  </div>
                  <div className="flex justify-between gap-2.5 py-2">
                    <span>Balance*</span>
                    <b className="tabular-nums">
                      {formatCurrency(bill - diesel - paid)}
                    </b>
                  </div>
                </div>
              );
            })}

            {commonDiesel > 0 && (
              <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
                <b className="block">Common Machine Diesel (not allocated)</b>
                <div className="flex justify-between gap-2.5 py-2">
                  <span>Common expense</span>
                  <b className="tabular-nums">{formatCurrency(commonDiesel)}</b>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => exportReportCSV(db)}
        className="mt-2.5 w-full rounded-[9px] border-0 bg-btn-light px-[13px] py-[11px] font-bold text-brand"
      >
        Download CSV (Excel)
      </button>
    </section>
  );
}
