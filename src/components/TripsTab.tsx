import { useState } from 'react';
import type { TripRecord, Vehicle } from '../types';
import { formatCurrency, getToday } from '../utils';
import { RecordItem } from './RecordItem';

interface TripsTabProps {
  companies: string[];
  vehicles: Vehicle[];
  trips: TripRecord[];
  onAddTrip: (trip: Omit<TripRecord, 'id'>) => void;
  onDeleteTrip: (id: number) => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

const inputClass =
  'w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink';
const labelClass =
  'mb-[5px] mt-2.5 block text-[12px] font-semibold text-label';

export function TripsTab({
  companies,
  vehicles,
  trips,
  onAddTrip,
  onDeleteTrip,
  onNotify,
}: TripsTabProps) {
  const [date, setDate] = useState<string>(getToday);
  const [company, setCompany] = useState<string>('');
  const [vehicle, setVehicle] = useState<string>('');
  const [count, setCount] = useState<string>('1');
  const [brassPerTrip, setBrassPerTrip] = useState<string>('7');
  const [rate, setRate] = useState<string>('700');

  const countNum = Number(count) || 0;
  const brassNum = Number(brassPerTrip) || 0;
  const rateNum = Number(rate) || 0;
  const totalBrass = (countNum * brassNum).toFixed(2);
  const totalBill = formatCurrency(Number(totalBrass) * rateNum);

  const selectedCompany = companies.includes(company) ? company : '';
  const selectedVehicle = vehicles.some((v) => v.number === vehicle)
    ? vehicle
    : '';

  const handleSave = () => {
    if (
      !selectedCompany ||
      !selectedVehicle ||
      !date ||
      countNum <= 0 ||
      brassNum <= 0 ||
      rateNum <= 0
    ) {
      onNotify('सभी Trip details सही भरें', 'error');
      return;
    }

    onAddTrip({
      company: selectedCompany,
      vehicle: selectedVehicle,
      date,
      count: countNum,
      brass: countNum * brassNum,
      rate: rateNum,
      bill: countNum * brassNum * rateNum,
    });
    onNotify('Trip saved', 'success');
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Daily Trip Entry
      </h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px] min-[650px]:grid min-[650px]:grid-cols-2 min-[650px]:gap-x-3">
        <div>
          <label className={labelClass} htmlFor="tripDate">
            Date
          </label>
          <input
            id="tripDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tripCompany">
            Company / Crusher
          </label>
          <select
            id="tripCompany"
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
          <label className={labelClass} htmlFor="tripVehicle">
            Vehicle Number
          </label>
          <select
            id="tripVehicle"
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

        <div>
          <label className={labelClass} htmlFor="tripCount">
            Number of Trips
          </label>
          <input
            id="tripCount"
            type="number"
            min="1"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tripBrass">
            Brass per Trip
          </label>
          <input
            id="tripBrass"
            type="number"
            min="0.01"
            step="0.01"
            value={brassPerTrip}
            onChange={(e) => setBrassPerTrip(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tripRate">
            Rate per Brass (₹)
          </label>
          <input
            id="tripRate"
            type="number"
            min="0.01"
            step="0.01"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tripBrassTotal">
            Total Brass
          </label>
          <input
            id="tripBrassTotal"
            value={totalBrass}
            readOnly
            className={`${inputClass} tabular-nums`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tripBill">
            Trip Bill (₹)
          </label>
          <input
            id="tripBill"
            value={totalBill}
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
        Save Trip Record
      </button>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Trip Records</b>
        {trips.length > 0 ? (
          trips
            .slice()
            .reverse()
            .map((trip) => (
              <RecordItem
                key={trip.id}
                title={trip.vehicle}
                description={`${trip.date} · ${trip.company} · ${trip.count} trips · ${trip.brass.toFixed(2)} brass`}
                amount={trip.bill}
                onDelete={() => onDeleteTrip(trip.id)}
              />
            ))
        ) : (
          <p className="my-2 text-[12px] text-muted">No trip entries.</p>
        )}
      </div>
    </section>
  );
}
