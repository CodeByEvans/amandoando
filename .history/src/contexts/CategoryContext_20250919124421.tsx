import { createContext, useContext } from "react";

const CategoryContext = createContext(null);

export const useCategories = () => {
  const context = useContext(CategoryContext);
};
