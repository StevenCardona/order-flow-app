import { DetailPanel } from '@/components/custom/panels/DetailPanel';
import { useOrder } from '../../hooks/useOrder';

interface ViewOrderPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
}

export default function ViewOrderPanel({ open, onOpenChange, id }: ViewOrderPanelProps) {
  const { data: order } = useOrder(id);

  return (
    <DetailPanel open={open} onOpenChange={onOpenChange}>
      <DetailPanel.Header>
        <h2 className="text-base font-semibold leading-tight">Editar pedido</h2>
        {order?.orderNumber ? (
          <p className="text-xs text-muted-foreground">#{order.orderNumber}</p>
        ) : null}
      </DetailPanel.Header>
      <DetailPanel.Body />
    </DetailPanel>
  );
}
