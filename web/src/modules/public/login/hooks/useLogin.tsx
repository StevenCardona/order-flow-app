import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { LoginRequest } from '../types/authRequest';
import { AuthAPIS } from '../apis/authApis';
import { useAuthStore } from '@/lib/stores/authStore';

export function useLogin(isRememberMe: boolean = false) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: LoginRequest) => AuthAPIS.login(body),
    onSuccess: (user) => {
      useAuthStore.getState().login(user, isRememberMe);
      queryClient.clear();
    },
  });
}
