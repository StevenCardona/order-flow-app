import { Button } from '@/components/ui/button';
import { useLogin } from './hooks/useLogin';
import { useNavigate } from 'react-router-dom';

export const LoginView = () => {
  const { data, mutate, error, isPending, isError, isSuccess } = useLogin();
  const navigate = useNavigate();

  const handleLogin = () => {
    mutate(
      {
        email: 'stevencardona.2021@gmail.com',
        password: 'webmaster',
      },
      {
        onSuccess: (res) => {
          navigate('/', { replace: true });
        },
        onError: (res) => {
          console.log(res);
        },
      },
    );
  };

  return (
    <div>
      <Button
        onClick={() => {
          handleLogin();
        }}
      >
        Iniciar sesión
      </Button>
    </div>
  );
};
