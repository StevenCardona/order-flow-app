import { Pencil, Plus, User } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox';
import { useClients } from '../../hooks/useClients';
import type { Client } from '../../types/Clients';
import ClientSummaryCard from '../ClientSummaryCard';
import CreateClientModal from '../modals/CreateClientModal';
import UpdateClientModal from '../modals/UpdateClientModal';

type ClientComboboxProps = {
  value: Client | null;
  onChange: (client: Client | null) => void;
  disabled?: boolean;
};

export default function ClientCombobox({ value, onChange, disabled }: ClientComboboxProps) {
  const { data: clients = [], isLoading, isError } = useClients(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const options = useMemo(() => {
    if (value && !clients.some((client) => client.id === value.id)) {
      return [value, ...clients];
    }
    return clients;
  }, [clients, value]);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="min-w-0 flex-1">
          <Combobox
            items={options}
            value={value}
            onValueChange={(client) => onChange(client ?? null)}
            itemToStringLabel={(client) => client.fullName}
            isItemEqualToValue={(a, b) => a.id === b.id}
            disabled={disabled || isLoading}
          >
            <ComboboxInput
              placeholder={isLoading ? 'Cargando clientes…' : 'Buscar cliente por nombre o email…'}
              disabled={disabled || isLoading}
              showClear={Boolean(value)}
            />
            <ComboboxContent className="w-[min(36rem,var(--available-width))] min-w-[22rem]">
              <ComboboxEmpty>
                {isError ? 'No se pudieron cargar los clientes.' : 'No se encontraron clientes.'}
              </ComboboxEmpty>
              <ComboboxList>
                {(client: Client) => (
                  <ComboboxItem key={client.id} value={client} className="items-start py-1.5">
                    <User className="text-muted-foreground mt-0.5 size-4 shrink-0" />
                    <span className="grid min-w-0 flex-1 leading-tight">
                      <span className="truncate font-medium">{client.fullName}</span>
                      <span className="text-muted-foreground truncate text-xs">
                        {[client.email, client.document, client.cellphone].filter(Boolean).join(' · ') ||
                          'Sin datos de contacto'}
                      </span>
                    </span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
        <Button type="button" variant="outline" disabled={disabled} onClick={() => setCreateOpen(true)}>
          <Plus />
          Nuevo cliente
        </Button>
      </div>

      {value ? (
        <ClientSummaryCard
          fullName={value.fullName}
          document={value.document}
          cellphone={value.cellphone}
          city={value.city}
          email={value.email}
          actions={
            <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={() => setEditOpen(true)}>
              <Pencil />
              Editar
            </Button>
          }
        />
      ) : null}

      <CreateClientModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={(client) => onChange(client)}
      />
      <UpdateClientModal
        id={value?.id ?? null}
        open={editOpen}
        onOpenChange={setEditOpen}
        onUpdated={(client) => onChange(client)}
      />
    </div>
  );
}
