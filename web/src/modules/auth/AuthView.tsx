import { PageHeader } from '@/components/page-header';
import { VIEW_MODES } from '@/lib/types';

interface AuthViewProps {
  mode: string;
}

export default function AuthView({ mode }: AuthViewProps) {
  const label = mode === VIEW_MODES.ADMIN_ROLE_VIEW ? 'Administrador' : 'Vendedor';

  return (
    <PageHeader title="Bienvenido" subtitle={`Sesión iniciada como ${label}.`} />
  );
}
