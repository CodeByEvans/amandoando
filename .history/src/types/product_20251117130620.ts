import { Category } from "./category";
import { Tag } from "./tags";

export interface Product {
  id: string; // The ID from MongoDB, mapped to a string
  name: string;
  description: string;
  originalPrice?: number;
  price: number;
  stock: number;
  rating: number;
  reviews: number; // This can be removed if you use ratingCount, or kept for display
  category: Category;
  tags: Tag[];
  image: string;
  images: string[];
  badge?: string;
  slug: string;
  isFeatured: boolean;
  isActive: boolean;
  features: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductResponse {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}
