import {
  Apple,
  Baby,
  Book,
  Car,
  Coffee,
  Cpu,
  Dumbbell,
  Flower2,
  Gift,
  Heart,
  House,
  Leaf,
  Shirt,
  ShoppingBasket,
  Star,
  Tag,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

export type CategoryIconCatalogItem = {
  name: string;
  label: string;
  icon: LucideIcon;
};

export const CATEGORY_ICONS: CategoryIconCatalogItem[] = [
  { name: 'coffee', label: 'Café', icon: Coffee },
  { name: 'basket', label: 'Canasta', icon: ShoppingBasket },
  { name: 'shirt', label: 'Ropa', icon: Shirt },
  { name: 'home', label: 'Hogar', icon: House },
  { name: 'cpu', label: 'Tecnología', icon: Cpu },
  { name: 'tag', label: 'Etiqueta', icon: Tag },
  { name: 'apple', label: 'Alimentos', icon: Apple },
  { name: 'leaf', label: 'Natural', icon: Leaf },
  { name: 'utensils', label: 'Cocina', icon: Utensils },
  { name: 'heart', label: 'Favoritos', icon: Heart },
  { name: 'star', label: 'Destacados', icon: Star },
  { name: 'gift', label: 'Regalos', icon: Gift },
  { name: 'car', label: 'Transporte', icon: Car },
  { name: 'book', label: 'Libros', icon: Book },
  { name: 'baby', label: 'Bebé', icon: Baby },
  { name: 'dumbbell', label: 'Deporte', icon: Dumbbell },
  { name: 'flower', label: 'Flores', icon: Flower2 },
];

const FALLBACK_ICON: CategoryIconCatalogItem = {
  name: 'tag',
  label: 'Etiqueta',
  icon: Tag,
};

export function findCategoryIcon(name: string | null | undefined): CategoryIconCatalogItem | null {
  if (!name?.trim()) return null;
  return CATEGORY_ICONS.find((item) => item.name === name.trim()) ?? null;
}

export function resolveCategoryIcon(name: string | null | undefined): CategoryIconCatalogItem {
  return findCategoryIcon(name) ?? FALLBACK_ICON;
}
