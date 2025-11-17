export interface Category {
  id: string; // The ID from MongoDB, mapped to a string
  name: string;
  description?: string;
  image?: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  isActive?: boolean;
  color?: string;
  itemsCount?: number;
}
