import { cn } from '@/lib/utils';
import { formatCop } from '../../utils/formatCop';
import { amountsDiffer, type OrderTotalsPreview } from '../../utils/previewOrderTotals';

function SummaryRow({
  label,
  current,
  previous,
  emphasize,
}: {
  label: string;
  current: number;
  previous?: number;
  emphasize?: boolean;
}) {
  const changed = previous != null && amountsDiffer(current, previous);
  return (
    <div className={cn('flex items-baseline justify-between gap-3', emphasize && 'border-t pt-1.5 font-semibold')}>
      <span className={emphasize ? undefined : 'text-muted-foreground'}>{label}</span>
      <span className="text-right">
        <span>{formatCop(current)}</span>
        {changed && previous != null ? (
          <span className="text-muted-foreground ml-2 text-xs font-normal line-through">{formatCop(previous)}</span>
        ) : null}
      </span>
    </div>
  );
}

type OrderTotalsSummaryProps = {
  preview: OrderTotalsPreview;
  previous?: OrderTotalsPreview | null;
  showCollection?: boolean;
};

export default function OrderTotalsSummary({
  preview,
  previous,
  showCollection = true,
}: OrderTotalsSummaryProps) {
  return (
    <section className="space-y-2">
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Resumen</h3>
      <div className="bg-muted/50 space-y-1.5 rounded-lg p-3 text-sm">
        <SummaryRow label="Subtotal" current={preview.subtotal} previous={previous?.subtotal} />
        <SummaryRow label="Descuento" current={preview.discount} previous={previous?.discount} />
        <SummaryRow label="Impuesto" current={preview.tax} previous={previous?.tax} />
        <SummaryRow label="Envío" current={preview.shipping} previous={previous?.shipping} />
        <SummaryRow label="Total" current={preview.total} previous={previous?.total} emphasize />
        {showCollection ? (
          <>
            <SummaryRow
              label="Por cobrar"
              current={preview.moneyToCollect}
              previous={previous?.moneyToCollect}
            />
            <SummaryRow
              label="Cobrado"
              current={preview.moneyCollected}
              previous={previous?.moneyCollected}
            />
          </>
        ) : null}
      </div>
    </section>
  );
}
