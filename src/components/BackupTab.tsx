import { useRef } from 'react';
import type { MiningDatabase } from '../types';
import { downloadFile, isValidDatabase } from '../utils';

interface BackupTabProps {
  db: MiningDatabase;
  onRestore: (data: MiningDatabase) => void;
  onClearAll: () => void;
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

export function BackupTab({
  db,
  onRestore,
  onClearAll,
  onNotify,
}: BackupTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadBackup = () => {
    downloadFile(
      'kamdhenu-backup.json',
      JSON.stringify(db, null, 2),
      'application/json'
    );
  };

  const handleRestore = () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      onNotify('Backup file select करें', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        if (!isValidDatabase(parsed)) {
          throw new Error('Invalid backup structure');
        }
        onRestore(parsed);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        onNotify('Backup restored', 'success');
      } catch {
        onNotify('Invalid backup file', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <section>
      <h2 className="mx-0.5 mb-3 mt-[7px] text-[18px] font-bold">
        Backup &amp; Restore
      </h2>

      <div className="my-2.5 rounded-[13px] border border-line bg-card p-[13px]">
        <p className="mt-0">
          डेटा इसी मोबाइल और इसी browser में सेव रहता है। नियमित Backup डाउनलोड करें।
        </p>

        <button
          type="button"
          onClick={handleDownloadBackup}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-brand px-[13px] py-[11px] font-bold text-white"
        >
          Download Full Backup
        </button>

        <label
          className="mb-[5px] mt-2.5 block text-[12px] font-semibold text-label"
          htmlFor="restoreFile"
        >
          Restore JSON Backup
        </label>
        <input
          ref={fileInputRef}
          id="restoreFile"
          type="file"
          accept=".json,application/json"
          className="w-full rounded-[9px] border border-input-line bg-white p-[11px] text-[15px] text-ink"
        />

        <button
          type="button"
          onClick={handleRestore}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-btn-light px-[13px] py-[11px] font-bold text-brand"
        >
          Restore Backup
        </button>

        <p className="my-3 rounded-[9px] border border-notice-line bg-notice-bg p-2.5 text-[12px] leading-[1.5]">
          Restore करने पर वर्तमान डेटा replace होगा। पहले मौजूदा डेटा का backup लें।
        </p>

        <button
          type="button"
          onClick={onClearAll}
          className="mt-2.5 w-full rounded-[9px] border-0 bg-danger-bg px-[13px] py-[11px] font-bold text-danger"
        >
          Delete All Data
        </button>
      </div>
    </section>
  );
}
