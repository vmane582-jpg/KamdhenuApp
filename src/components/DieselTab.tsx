import { useState } from 'react';
import type { DieselRecord, DieselType, Vehicle } from '../types';
import { formatCurrency, getToday } from '../utils';
import { RecordItem } from './RecordItem';

interface DieselTabProps {
  companies: string[];
  vehicles: Vehicle[];
  diesel: DieselRecord[];
  onAddDiesel: (entry: Omit<DieselRecord, 'id'>) => void;
  onDeleteDiesel: (id: number) => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

const inputClass =
  'w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink';
const labelClass =
  'mb-[5px] mt-2.5 block text-[12px] font-semibold text-label';

export function DieselTab({
  companies,
  vehicles,
  diesel,
  onAddDiesel,
  onDeleteDiesel,
  onNotify,
}: DieselTabProps) {
  const [date, setDate] = useState<string>(getToday);
  const [type, setType] = useState<DieselType>('Hyva Diesel');
  const [vehicle, setVehicle] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [litres, setLitres] = useState<string>('100');
  const [rate, setRate] = useState<string>('90');

  const litresNum = Number(litres) || 0;
  const rateNum = Number(rate) || 0;
  const totalCost = formatCurrency(litresNum * rateNum);

  const selectedCompany = companies.includes(company) ? company : '';
  const selectedVehicle = vehicles.some((v) => v.number === vehicle)
    ? vehicle
    : '';

  const handleSave = () => {
    const resolvedVehicle = type === 'Hyva Diesel' ? selectedVehicle : '';
    if (
      !date ||
      litresNum <= 0 ||
      rateNum <= 0 ||
      (type === 'Hyva Diesel' && !resolvedVehicle)
    ) {
      onNotify('Diesel details सही भरें', 'error');
      return;
    }

    onAddDiesel({
      type,
      company: selectedCompany,
      vehicle: resolvedVehicle,
      date,
      litres: litresNum,
      rate: rateNum,
      amount: litresNum * rateNum,
    });
    onNotify('Diesel saved', 'success');
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Diesel Entry
      </h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px] min-[650px]:grid min-[650px]:grid-cols-2 min-[650px]:gap-x-3">
        <div>
          <label className={labelClass} htmlFor="dieselDate">
            Date
          </label>
          <input
            id="dieselDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="dieselType">
            Diesel Category
          </label>
          <select
            id="dieselType"
            value={type}
            onChange={(e) => setType(e.target.value as DieselType)}
            className={inputClass}
          >
            <option value="Hyva Diesel">Hyva Diesel</option>
            <option value="Excavator Diesel">Excavator Diesel</option>
            <option value="Drill Machine Diesel">Drill Machine Diesel</option>
          </select>
        </div>

        {type === 'Hyva Diesel' && (
          <div>
            <label className={labelClass} htmlFor="dieselVehicle">
              Hyva Vehicle Number
            </label>
            <select
              id="dieselVehicle"
              value={selectedVehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className={inputClass}
            >
              <option value="">Select vehicle</option>
              {vehicles.map((v) => (
                <option key={v.number} value={v.number}>
                  {v.number}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className={labelClass} htmlFor="dieselCompany">
            Company Allocation
          </label>
          <select
            id="dieselCompany"
            value={selectedCompany}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          >
            <option value="">Common / Not Allocated</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <small className="mt-1 block text-[12px] text-muted">
            Common चुनें यदि मशीन कई कंपनियों के लिए काम करती है।
          </small>
        </div>

        <div>
          <label className={labelClass} htmlFor="dieselLitres">
            Litres
          </label>
          <input
            id="dieselLitres"
            type="number"
            min="0.01"
            step="0.01"
            value={litres}
            onChange={(e) => setLitres(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="dieselRate">
            Rate per Litre (₹)
          </label>
          <input
            id="dieselRate"
            type="number"
            min="0.01"
            step="0.01"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="dieselTotal">
            Total Diesel Cost (₹)
          </label>
          <input
            id="dieselTotal"
            value={totalCost}
            readOnly
            className={`${inputClass} tabular-nums`}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
      >
        Save Diesel Entry
      </button>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Diesel Records</b>
        {diesel.length > 0 ? (
          diesel
            .slice()
            .reverse()
            .map((entry) => (
              <RecordItem
                key={entry.id}
                title={entry.type}
                description={`${entry.date} · ${entry.company || 'Common'} · ${entry.vehicle || 'Machine'} · ${entry.litres} L × ${formatCurrency(entry.rate)}`}
                amount={entry.amount}
                onDelete={() => onDeleteDiesel(entry.id)}
              />
            ))
        ) : (
          <p className="my-2 text-[12px] text-muted">No diesel entries.</p>
        )}
      </div>
    </section>
  );
}
