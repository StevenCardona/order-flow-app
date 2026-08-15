import { DetailPanel } from '@/components/custom/panels/DetailPanel';

interface CreateOrderPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateOrderPanel({ open, onOpenChange }: CreateOrderPanelProps) {
  return (
    <DetailPanel open={open} onOpenChange={onOpenChange}>
      <DetailPanel.Header>
        <h2 className="text-base font-semibold leading-tight">Crear pedido</h2>
      </DetailPanel.Header>
      <DetailPanel.Body />
    </DetailPanel>
  );
}
