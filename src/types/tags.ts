import { Category } from "./category";

export interface Tag {
  id: string;
  name: string;
  slug: string;
  category: Category;
}
