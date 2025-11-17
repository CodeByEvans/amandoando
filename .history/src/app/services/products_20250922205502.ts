import { ProductResponse } from "@/src/types/product";
import axios from "axios";

export async function getProducts(): Promise<ProductResponse[]> {
  try {
    const { data } = await axios.get("/api/products");
    return data;
  } catch (error: any) {
    console.error("Error fetching products:", error);
    throw error;
  }
}
