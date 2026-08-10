import { useAuthStore } from '@/lib/stores/authStore';
import AuthView from '@/modules/auth/AuthView';

export const AuthPage = () => {
  const mode = useAuthStore().user?.roleName;

  if (!mode) {
    return null;
  }

  return (
    <div>
      <AuthView mode={mode} />
    </div>
  );
};
