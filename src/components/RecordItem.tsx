import { formatCurrency } from '../utils';

interface RecordItemProps {
  title: string;
  description: string;
  amount: number;
  onDelete: () => void;
}

export function RecordItem({
  title,
  description,
  amount,
  onDelete,
}: RecordItemProps) {
  return (
    <div className="border-b border-line py-2.5 last:border-b-0">
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <b className="block text-[15px] font-bold text-ink">{title}</b>
          <small className="block text-[12px] text-muted">{description}</small>
        </div>
        <div className="shrink-0 text-right">
          <b className="block text-[15px] font-bold tabular-nums text-ink">
            {formatCurrency(amount)}
          </b>
          <button
            type="button"
            onClick={onDelete}
            className="mt-1.5 w-auto rounded-[9px] border-0 bg-danger-bg px-2 py-[5px] text-[13px] font-bold text-danger"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
