import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type DashboardWidgetCardProps = {
  title: string;
  isLoading?: boolean;
  error?: boolean;
  skeletonClassName?: string;
  children: React.ReactNode;
};

export function DashboardWidgetCard({
  title,
  isLoading,
  error,
  skeletonClassName,
  children,
}: DashboardWidgetCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? <Skeleton className={skeletonClassName ?? 'h-48 w-full'} /> : null}
        {!isLoading && error ? (
          <p className="text-sm text-muted-foreground">No se pudo cargar este bloque.</p>
        ) : null}
        {!isLoading && !error ? children : null}
      </CardContent>
    </Card>
  );
}
