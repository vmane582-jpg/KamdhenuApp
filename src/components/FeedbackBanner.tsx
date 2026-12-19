import type { ConfirmRequest, FeedbackMessage } from '../types';

interface ToastProps {
  message: FeedbackMessage | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  const isError = message.tone === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-24px)] max-w-[420px] -translate-x-1/2 items-center justify-between gap-3 rounded-[9px] border px-3.5 py-2.5 text-[13px] font-semibold shadow-md ${
        isError
          ? 'border-danger/30 bg-danger-bg text-danger'
          : 'border-brand/25 bg-brand text-white'
      }`}
    >
      <span>{message.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className={`rounded px-2 py-0.5 text-[12px] font-bold ${
          isError ? 'text-danger hover:bg-danger/10' : 'text-white/90 hover:bg-white/10'
        }`}
      >
        OK
      </button>
    </div>
  );
}

interface ConfirmDialogProps {
  request: ConfirmRequest | null;
  onCancel: () => void;
}

export function ConfirmDialog({ request, onCancel }: ConfirmDialogProps) {
  if (!request) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="w-full max-w-[360px] rounded-[13px] border border-line bg-card p-4 shadow-lg">
        <p className="m-0 text-[15px] leading-relaxed text-ink">
          {request.message}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="w-full rounded-[9px] border-0 bg-btn-light px-3 py-2.5 text-[14px] font-bold text-brand"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={request.onConfirm}
            className="w-full rounded-[9px] border-0 bg-danger-bg px-3 py-2.5 text-[14px] font-bold text-danger"
          >
            {request.confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}
