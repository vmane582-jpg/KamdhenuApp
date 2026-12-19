import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackupTab } from './components/BackupTab';
import { DashboardTab } from './components/DashboardTab';
import { DieselTab } from './components/DieselTab';
import { ConfirmDialog, Toast } from './components/FeedbackBanner';
import { PaymentsTab } from './components/PaymentsTab';
import { ReportsTab } from './components/ReportsTab';
import { SetupTab } from './components/SetupTab';
import { TripsTab } from './components/TripsTab';
import type {
  ConfirmRequest,
  DieselRecord,
  FeedbackMessage,
  MiningDatabase,
  PaymentRecord,
  TabId,
  TripRecord,
  Vehicle,
} from './types';
import {
  computeTotals,
  createEmptyDatabase,
  loadDatabase,
  saveDatabase,
} from './utils';

const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Dashboard' },
  { id: 'trips', label: 'Trips' },
  { id: 'diesel', label: 'Diesel' },
  { id: 'payments', label: 'Payments' },
  { id: 'setup', label: 'Company / Vehicle' },
  { id: 'reports', label: 'Reports' },
  { id: 'backup', label: 'Backup' },
];

export default function App() {
  const [db, setDb] = useState<MiningDatabase>(loadDatabase);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [toast, setToast] = useState<FeedbackMessage | null>(null);
  const [confirmRequest, setConfirmRequest] = useState<ConfirmRequest | null>(
    null
  );
  const toastTimerRef = useRef<number | null>(null);

  const persist = useCallback((next: MiningDatabase) => {
    setDb(next);
    saveDatabase(next);
  }, []);

  const notify = useCallback((text: string, tone: 'success' | 'error') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totals = useMemo(() => computeTotals(db), [db]);

  const handleAddCompany = (name: string) => {
    persist({ ...db, companies: [...db.companies, name] });
  };

  const handleAddVehicle = (vehicle: Vehicle) => {
    persist({ ...db, vehicles: [...db.vehicles, vehicle] });
  };

  const handleAddTrip = (trip: Omit<TripRecord, 'id'>) => {
    persist({ ...db, trips: [...db.trips, { ...trip, id: Date.now() }] });
  };

  const handleAddDiesel = (entry: Omit<DieselRecord, 'id'>) => {
    persist({ ...db, diesel: [...db.diesel, { ...entry, id: Date.now() }] });
  };

  const handleAddPayment = (payment: Omit<PaymentRecord, 'id'>) => {
    persist({
      ...db,
      payments: [...db.payments, { ...payment, id: Date.now() }],
    });
  };

  const requestDelete = (
    type: 'trips' | 'diesel' | 'payments',
    id: number
  ) => {
    setConfirmRequest({
      message: 'यह entry delete करें?',
      confirmLabel: 'Delete',
      onConfirm: () => {
        setDb((current) => {
          const next = {
            ...current,
            [type]: current[type].filter((item) => item.id !== id),
          };
          saveDatabase(next);
          return next;
        });
        setConfirmRequest(null);
      },
    });
  };

  const requestClearAll = () => {
    setConfirmRequest({
      message: 'सारा डेटा हमेशा के लिए मिट जाएगा। जारी रखें?',
      confirmLabel: 'Delete All',
      onConfirm: () => {
        persist(createEmptyDatabase());
        setConfirmRequest(null);
      },
    });
  };

  return (
    <div className="min-h-screen bg-surface text-ink">
      <div className="sticky top-0 z-[5]">
        <header className="bg-brand px-4 pb-[13px] pt-[17px] text-white">
          <h1 className="m-0 text-[19px] font-bold leading-tight">
            KAMDHENU MINING &amp; TRANSPORT MANAGER
          </h1>
          <p className="mb-0 mt-[3px] text-[11px] tracking-[0.5px] text-brand-subtle">
            MINING · QUARRY · TRANSPORT DAILY ACCOUNTS
          </p>
        </header>

        <nav
          aria-label="Primary navigation"
          className="flex gap-1.5 overflow-x-auto border-b border-line bg-white p-[9px]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-[20px] border-0 px-3 py-[9px] font-semibold transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'bg-chip text-brand-text hover:bg-btn-light'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      <main className="mx-auto max-w-[850px] px-3 pb-[50px] pt-[13px]">
        {activeTab === 'home' && (
          <DashboardTab db={db} totals={totals} onNavigate={setActiveTab} />
        )}
        {activeTab === 'trips' && (
          <TripsTab
            companies={db.companies}
            vehicles={db.vehicles}
            trips={db.trips}
            onAddTrip={handleAddTrip}
            onDeleteTrip={(id) => requestDelete('trips', id)}
            onNotify={notify}
          />
        )}
        {activeTab === 'diesel' && (
          <DieselTab
            companies={db.companies}
            vehicles={db.vehicles}
            diesel={db.diesel}
            onAddDiesel={handleAddDiesel}
            onDeleteDiesel={(id) => requestDelete('diesel', id)}
            onNotify={notify}
          />
        )}
        {activeTab === 'payments' && (
          <PaymentsTab
            companies={db.companies}
            payments={db.payments}
            onAddPayment={handleAddPayment}
            onDeletePayment={(id) => requestDelete('payments', id)}
            onNotify={notify}
          />
        )}
        {activeTab === 'setup' && (
          <SetupTab
            companies={db.companies}
            vehicles={db.vehicles}
            onAddCompany={handleAddCompany}
            onAddVehicle={handleAddVehicle}
            onNotify={notify}
          />
        )}
        {activeTab === 'reports' && <ReportsTab db={db} />}
        {activeTab === 'backup' && (
          <BackupTab
            db={db}
            onRestore={persist}
            onClearAll={requestClearAll}
            onNotify={notify}
          />
        )}
      </main>

      <Toast message={toast} onDismiss={() => setToast(null)} />
      <ConfirmDialog
        request={confirmRequest}
        onCancel={() => setConfirmRequest(null)}
      />
    </div>
  );
}
