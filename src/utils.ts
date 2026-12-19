import type { BusinessTotals, MiningDatabase } from './types';

export const STORAGE_KEY = 'kamdhenu_manager_v2';

export function createEmptyDatabase(): MiningDatabase {
  return {
    companies: [],
    vehicles: [],
    trips: [],
    diesel: [],
    payments: [],
  };
}

export function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatCurrency(value: number | string | undefined): string {
  return (
    '₹' +
    Number(value || 0).toLocaleString('en-IN', {
      maximumFractionDigits: 2,
    })
  );
}

export function isValidDatabase(value: unknown): value is MiningDatabase {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    Array.isArray(candidate.companies) &&
    Array.isArray(candidate.vehicles) &&
    Array.isArray(candidate.trips) &&
    Array.isArray(candidate.diesel) &&
    Array.isArray(candidate.payments)
  );
}

export function loadDatabase(): MiningDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyDatabase();
    const parsed: unknown = JSON.parse(raw);
    return isValidDatabase(parsed) ? parsed : createEmptyDatabase();
  } catch {
    return createEmptyDatabase();
  }
}

export function saveDatabase(db: MiningDatabase): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function computeTotals(db: MiningDatabase): BusinessTotals {
  const bill = db.trips.reduce((sum, trip) => sum + trip.bill, 0);
  const diesel = db.diesel.reduce((sum, entry) => sum + entry.amount, 0);
  const paid = db.payments.reduce((sum, payment) => sum + payment.amount, 0);
  const brass = db.trips.reduce((sum, trip) => sum + trip.brass, 0);
  const trips = db.trips.reduce((sum, trip) => sum + trip.count, 0);

  return {
    bill,
    diesel,
    paid,
    brass,
    trips,
    balance: bill - diesel - paid,
  };
}

export function downloadFile(name: string, data: string, mimeType: string): void {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportReportCSV(db: MiningDatabase): void {
  const rows: (string | number)[][] = [
    [
      'Type',
      'Date',
      'Company',
      'Vehicle/Machine',
      'Trips',
      'Brass',
      'Litres',
      'Rate',
      'Amount',
    ],
  ];

  db.trips.forEach((trip) => {
    rows.push([
      'Trip',
      trip.date,
      trip.company,
      trip.vehicle,
      trip.count,
      trip.brass,
      '',
      trip.rate,
      trip.bill,
    ]);
  });

  db.diesel.forEach((entry) => {
    rows.push([
      entry.type,
      entry.date,
      entry.company || 'Common',
      entry.vehicle || '',
      '',
      '',
      entry.litres,
      entry.rate,
      entry.amount,
    ]);
  });

  db.payments.forEach((payment) => {
    rows.push([
      'Payment',
      payment.date,
      payment.company,
      '',
      '',
      '',
      '',
      '',
      payment.amount,
    ]);
  });

  const csv =
    '\ufeff' +
    rows
      .map((row) =>
        row
          .map((cell) => '"' + String(cell ?? '').replace(/"/g, '""') + '"')
          .join(',')
      )
      .join('\n');

  downloadFile('kamdhenu-report.csv', csv, 'text/csv;charset=utf-8');
}
