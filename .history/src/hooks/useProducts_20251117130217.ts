"use client";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/products";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000,
  });
}
