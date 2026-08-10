import { VIEW_MODES } from '@/lib/types';

interface AuthViewProps {
  mode: string;
}

export default function AuthView({ mode }: AuthViewProps) {
  const label = mode === VIEW_MODES.ADMIN_ROLE_VIEW ? 'Administrador' : 'Vendedor';

  return (
    <div className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight">Bienvenido</h1>
      <p className="text-muted-foreground">Sesión iniciada como {label}.</p>
    </div>
  );
}
