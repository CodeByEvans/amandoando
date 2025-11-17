import { Category } from "@/src/types/category";
import axios from "axios";

export const getCategories = async (): Promise<Category[]> => {
  try {
    const { data } = await axios.get("/api/categories");
    return data;
  } catch (error: any) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};
