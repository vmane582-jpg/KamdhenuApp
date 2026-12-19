import { useState } from 'react';
import type { PaymentRecord } from '../types';
import { getToday } from '../utils';
import { RecordItem } from './RecordItem';

interface PaymentsTabProps {
  companies: string[];
  payments: PaymentRecord[];
  onAddPayment: (payment: Omit<PaymentRecord, 'id'>) => void;
  onDeletePayment: (id: number) => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

const inputClass =
  'w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink';
const labelClass =
  'mb-[5px] mt-2.5 block text-[12px] font-semibold text-label';

export function PaymentsTab({
  companies,
  payments,
  onAddPayment,
  onDeletePayment,
  onNotify,
}: PaymentsTabProps) {
  const [date, setDate] = useState<string>(getToday);
  const [company, setCompany] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const selectedCompany = companies.includes(company) ? company : '';

  const handleSave = () => {
    const amountNum = Number(amount);
    if (!selectedCompany || !date || !amountNum || amountNum <= 0) {
      onNotify('Payment details सही भरें', 'error');
      return;
    }

    onAddPayment({
      company: selectedCompany,
      date,
      amount: amountNum,
      note,
    });
    setAmount('');
    setNote('');
    onNotify('Payment saved', 'success');
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Payment Received
      </h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px] min-[650px]:grid min-[650px]:grid-cols-2 min-[650px]:gap-x-3">
        <div>
          <label className={labelClass} htmlFor="payDate">
            Payment Date
          </label>
          <input
            id="payDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="payCompany">
            Company
          </label>
          <select
            id="payCompany"
            value={selectedCompany}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          >
            <option value="">Select company</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="payAmount">
            Amount Received (₹)
          </label>
          <input
            id="payAmount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="payNote">
            Reference / Note
          </label>
          <input
            id="payNote"
            placeholder="UTR / cash / cheque"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
      >
        Save Payment
      </button>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Payment Records</b>
        {payments.length > 0 ? (
          payments
            .slice()
            .reverse()
            .map((payment) => (
              <RecordItem
                key={payment.id}
                title={payment.company}
                description={`${payment.date} · ${payment.note || 'Payment received'}`}
                amount={payment.amount}
                onDelete={() => onDeletePayment(payment.id)}
              />
            ))
        ) : (
          <p className="my-2 text-[12px] text-muted">No payments.</p>
        )}
      </div>
    </section>
  );
}
