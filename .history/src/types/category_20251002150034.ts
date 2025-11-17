import { Tag } from "./tags";

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  slug: string;
  isActive: boolean;
  color?: string;
  icon?: string;
  itemsCount?: number;
  order: number;
  tags?: Tag[];
  type?: "category" | "page" | "trend";
}
