import axios from "axios";

export const getCategories = async () => {
  try {
    const { data } = await axios.get("/api/categories");
    return data;
  } catch (error: any) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};
