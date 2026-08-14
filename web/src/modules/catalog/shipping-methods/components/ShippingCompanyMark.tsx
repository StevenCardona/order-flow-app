import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import {
  findShippingCompany,
  getCompanyInitials,
  type ShippingCompanyCatalogItem,
} from '../constants/shippingCompanies';

type ShippingCompanyMarkProps = {
  companyName: string | null | undefined;
  company?: ShippingCompanyCatalogItem;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
};

export default function ShippingCompanyMark({
  companyName,
  company,
  size = 'default',
  className,
}: ShippingCompanyMarkProps) {
  const resolved = company ?? findShippingCompany(companyName);
  const label = resolved?.name ?? companyName?.trim() ?? 'Sin compañía';
  const initials = getCompanyInitials(label);
  const brandColor = resolved?.brandColor;

  return (
    <Avatar size={size} className={cn('rounded-md after:rounded-md', className)}>
      {resolved?.logoUrl ? (
        <AvatarImage src={resolved.logoUrl} alt={label} className="rounded-md object-contain" />
      ) : null}
      <AvatarFallback
        className="rounded-md text-[10px] font-semibold text-white"
        style={brandColor ? { backgroundColor: brandColor } : undefined}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
