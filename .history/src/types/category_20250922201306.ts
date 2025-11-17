export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  slug: string;
  isActive?: boolean;
  color?: string;
  itemsCount?: number;
  order: number;
  tags?: string[];
}
