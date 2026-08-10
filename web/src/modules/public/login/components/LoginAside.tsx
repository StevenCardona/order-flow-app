import { Boxes, Users } from 'lucide-react';

import { cn } from '@/lib/utils';

export type LoginAsideCard = {
  title: string;
  description: string;
  icon: 'boxes' | 'users';
};

export type LoginAsideProps = {
  imageSrc?: string;
  imageAlt?: string;
  cards?: LoginAsideCard[];
  className?: string;
};

const defaultCards: LoginAsideCard[] = [
  {
    icon: 'boxes',
    title: 'Control Total',
    description: 'Gestión de inventario y pedidos en tiempo real.',
  },
  {
    icon: 'users',
    title: 'Equipo Sincronizado',
    description: 'Comunicación fluida entre ventas y operaciones.',
  },
];

const cardIcons = {
  boxes: Boxes,
  users: Users,
} as const;

export function LoginAside({
  imageSrc = '/login-hero.jpg',
  imageAlt = 'Centro de distribución y gestión de pedidos',
  cards = defaultCards,
  className,
}: LoginAsideProps) {
  return (
    <aside className={cn('relative hidden min-h-screen overflow-hidden lg:block', className)}>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 size-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-950/75 via-primary-900/35 to-primary-800/20"
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-3 p-5 xl:gap-4 xl:p-7">
        {cards.map((card) => {
          const Icon = cardIcons[card.icon];
          return (
            <div
              key={card.title}
              className="rounded-xl border border-white/40 bg-white/65 p-4 shadow-sm backdrop-blur-md xl:p-5"
            >
              <span className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Icon className="size-5" strokeWidth={2.25} />
              </span>
              <h2 className="text-sm font-semibold text-foreground xl:text-base">{card.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground xl:text-sm">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
