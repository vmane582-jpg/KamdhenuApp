import { useState } from 'react';
import type { Vehicle } from '../types';

interface SetupTabProps {
  companies: string[];
  vehicles: Vehicle[];
  onAddCompany: (name: string) => void;
  onAddVehicle: (vehicle: Vehicle) => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

const inputClass =
  'w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink';
const labelClass =
  'mb-[5px] mt-2.5 block text-[12px] font-semibold text-label';

export function SetupTab({
  companies,
  vehicles,
  onAddCompany,
  onAddVehicle,
  onNotify,
}: SetupTabProps) {
  const [newCompany, setNewCompany] = useState<string>('');
  const [newVehicle, setNewVehicle] = useState<string>('');
  const [newCapacity, setNewCapacity] = useState<string>('');

  const handleAddCompany = () => {
    const trimmed = newCompany.trim();
    if (!trimmed) {
      onNotify('Company name भरें', 'error');
      return;
    }
    if (companies.includes(trimmed)) {
      onNotify('Company already exists', 'error');
      return;
    }
    onAddCompany(trimmed);
    setNewCompany('');
  };

  const handleAddVehicle = () => {
    const number = newVehicle.trim().toUpperCase();
    const capacity = Number(newCapacity);
    if (!number || !capacity || capacity <= 0) {
      onNotify('Vehicle number और capacity भरें', 'error');
      return;
    }
    if (vehicles.some((v) => v.number === number)) {
      onNotify('Vehicle already exists', 'error');
      return;
    }
    onAddVehicle({ number, capacity });
    setNewVehicle('');
    setNewCapacity('');
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Company &amp; Vehicle Setup
      </h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Add Company / Crusher</b>
        <label className={labelClass} htmlFor="newCompany">
          Company Name
        </label>
        <input
          id="newCompany"
          placeholder="Company name"
          value={newCompany}
          onChange={(e) => setNewCompany(e.target.value)}
          className={inputClass}
        />
        <button
          type="button"
          onClick={handleAddCompany}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
        >
          Add Company
        </button>

        <div className="mt-2">
          {companies.length > 0 ? (
            companies.map((company) => (
              <div
                key={company}
                className="flex justify-between gap-2.5 border-b border-line py-2 last:border-b-0"
              >
                <span>{company}</span>
                <span>Royalty: Company pays</span>
              </div>
            ))
          ) : (
            <p className="my-2 text-[12px] text-muted">No companies.</p>
          )}
        </div>
      </div>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <b className="block">Add Vehicle</b>
        <label className={labelClass} htmlFor="newVehicle">
          Vehicle Number
        </label>
        <input
          id="newVehicle"
          placeholder="MH 00 AB 1234"
          value={newVehicle}
          onChange={(e) => setNewVehicle(e.target.value)}
          className={inputClass}
        />
        <label className={labelClass} htmlFor="newCapacity">
          Capacity (Brass)
        </label>
        <input
          id="newCapacity"
          type="number"
          step="0.01"
          placeholder="e.g. 7"
          value={newCapacity}
          onChange={(e) => setNewCapacity(e.target.value)}
          className={inputClass}
        />
        <button
          type="button"
          onClick={handleAddVehicle}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
        >
          Add Vehicle
        </button>

        <div className="mt-2">
          {vehicles.length > 0 ? (
            vehicles.map((vehicle) => (
              <div
                key={vehicle.number}
                className="flex justify-between gap-2.5 border-b border-line py-2 last:border-b-0"
              >
                <span>{vehicle.number}</span>
                <span className="tabular-nums">{vehicle.capacity} Brass</span>
              </div>
            ))
          ) : (
            <p className="my-2 text-[12px] text-muted">No vehicles.</p>
          )}
        </div>
      </div>
    </section>
  );
}
