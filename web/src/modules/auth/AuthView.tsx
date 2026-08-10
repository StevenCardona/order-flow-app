import { VIEW_MODES } from '@/lib/types';

interface AuthViewProps {
  mode: string;
}

export default function AuthView({ mode }: AuthViewProps) {
  return <div>{mode == VIEW_MODES.ADMIN_ROLE_VIEW ? 'Administrador' : 'Vendedor'}</div>;
}
