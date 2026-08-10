import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import { getApiErrorMessage } from '@/lib/apis/api';
import { useFinalizeLogin, useLogin } from './hooks/useLogin';
import { LoginAside } from './components/LoginAside';
import { LoginForm } from './components/LoginForm';
import type { LoginFormValues } from './types/loginSchema';

export const LoginView = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const redirectTimeoutRef = useRef<number | null>(null);

  const { mutate, isPending } = useLogin();
  const finalizeLogin = useFinalizeLogin();

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current !== null) {
        window.clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (values: LoginFormValues) => {
    setErrorMessage(null);
    mutate(
      { email: values.email, password: values.password },
      {
        onSuccess: (user) => {
          setIsRedirecting(true);
          toast.success('Login exitoso');
          redirectTimeoutRef.current = window.setTimeout(() => {
            finalizeLogin(user, values.rememberMe);
            navigate('/', { replace: true });
          }, 2000);
        },
        onError: (error) => {
          setErrorMessage(
            getApiErrorMessage(error, 'No se pudo iniciar sesión. Inténtalo de nuevo.'),
          );
        },
      },
    );
  };

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-2">
      <LoginForm
        onSubmit={handleSubmit}
        isPending={isPending || isRedirecting}
        errorMessage={errorMessage}
      />
      <LoginAside />
    </div>
  );
};
