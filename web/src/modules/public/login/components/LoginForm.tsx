import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Loader2 } from 'lucide-react';

import { AppLogo } from '@/components/custom/brand/AppLogo';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { loginSchema, type LoginFormValues } from '../types/loginSchema';

export type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void;
  isPending: boolean;
  errorMessage?: string | null;
};

export function LoginForm({ onSubmit, isPending, errorMessage }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  return (
    <div className="flex h-full w-full flex-col justify-center bg-background px-6 py-10 sm:px-10 lg:px-14 xl:px-20">
      <div className="mx-auto w-full max-w-md">
        <AppLogo className="mb-10" size="md" />

        <header className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Bienvenido de nuevo
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Gestiona tus pedidos y operaciones con precisión y eficiencia.
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="space-y-2">
            <Label htmlFor="login-email">Correo electrónico</Label>
            <InputGroup className="h-11">
              <InputGroupAddon>
                <Mail />
              </InputGroupAddon>
              <InputGroupInput
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="nombre@empresa.com"
                disabled={isPending}
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
              />
            </InputGroup>
            {errors.email?.message ? (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Contraseña</Label>
            <InputGroup className="h-11">
              <InputGroupAddon>
                <Lock />
              </InputGroupAddon>
              <InputGroupInput
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                disabled={isPending}
                aria-invalid={Boolean(errors.password)}
                {...register('password')}
              />
            </InputGroup>
            {errors.password?.message ? (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Controller
              name="rememberMe"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="login-remember"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  disabled={isPending}
                />
              )}
            />
            <Label htmlFor="login-remember" className="font-normal text-muted-foreground">
              Recordarme
            </Label>
          </div>

          <Button type="submit" className="h-11 w-full text-sm font-semibold" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="animate-spin" />
                Entrando…
              </>
            ) : (
              'Entrar al panel'
            )}
          </Button>

          {errorMessage ? (
            <p className="text-center text-sm text-destructive" role="alert">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
