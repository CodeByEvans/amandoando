export interface Category {
  id: string; // The ID from MongoDB, mapped to a string
  name: string;
  description?: string;
  image?: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  isActive?: boolean;
  color?: string; // Tailwind CSS color class, e.g., "bg-blue-500"
}
