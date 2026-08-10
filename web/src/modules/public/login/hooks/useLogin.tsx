import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { LoginRequest } from '../types/authRequest';
import { AuthAPIS } from '../apis/authApis';
import { useAuthStore } from '@/lib/stores/authStore';
import type { AuthenticateUser } from '@/lib/stores/authTypesStore';

export function useLogin() {
  return useMutation({
    mutationFn: (body: LoginRequest) => AuthAPIS.login(body),
  });
}

/** Persist auth + clear queries after the success toast delay (avoids early RouteGuard redirect). */
export function useFinalizeLogin() {
  const queryClient = useQueryClient();

  return (user: AuthenticateUser, rememberMe = false) => {
    useAuthStore.getState().login(user, rememberMe);
    queryClient.clear();
  };
}
