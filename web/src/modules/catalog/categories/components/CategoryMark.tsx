import { cn } from '@/lib/utils';
import { resolveCategoryIcon } from '../constants/categoryIcons';

type CategoryMarkProps = {
  icon: string | null | undefined;
  color: string | null | undefined;
  size?: 'sm' | 'default';
  className?: string;
};

export default function CategoryMark({ icon, color, size = 'default', className }: CategoryMarkProps) {
  const resolved = resolveCategoryIcon(icon);
  const Icon = resolved.icon;

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-md text-white',
        size === 'sm' ? 'size-7' : 'size-9',
        !color && 'bg-muted text-muted-foreground',
        className,
      )}
      style={color ? { backgroundColor: color } : undefined}
      title={resolved.label}
    >
      <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} />
    </div>
  );
}
