import { Product } from "@/src/types/product";
import axios from "axios";

export async function getProducts(): Promise<Product[]> {
  try {
    const { data } = await axios.get("/api/products");
    return data;
  } catch (error: any) {
    console.error("Error fetching products:", error);
    throw error;
  }
}
