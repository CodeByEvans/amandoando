"use client";
import { useProducts } from "@/src/hooks/useProducts";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useState } from "react";

export default function CategoriaPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedTag, setSelectedTag] = useState<string>(
    searchParams.get("tag") || ""
  );
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("featured");

  const {
    data: products,
    isLoading: productsLoading,
    isError: productsError,
  } = useProducts();

  if (productsLoading) {
    return <div>Loading...</div>;
  }

  if (productsError) {
    return <div>Error loading products</div>;
  }

  const filteredProducts =
    products?.filter((product) => {
      const matchesTag =
        !selectedTag || product.tags?.some((tag) => tag.name === selectedTag);
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesTag && matchesPrice;
    }) || [];
}
