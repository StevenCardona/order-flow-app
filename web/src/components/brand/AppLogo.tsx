import { Package } from 'lucide-react';

import { cn } from '@/lib/utils';

type AppLogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

const iconSizes = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
} as const;

const iconInner = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
} as const;

const textSizes = {
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-2xl',
} as const;

export function AppLogo({ className, showWordmark = true, size = 'md' }: AppLogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm',
          iconSizes[size],
        )}
        aria-hidden
      >
        <Package className={iconInner[size]} strokeWidth={2.25} />
      </span>
      {showWordmark ? (
        <span className={cn('font-semibold tracking-tight text-primary', textSizes[size])}>
          OrderFlow
        </span>
      ) : null}
    </div>
  );
}
