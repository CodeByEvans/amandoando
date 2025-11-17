"use client";
import CollectionCard from "@/src/components/Collections/CollectionCard";
import { useCategories } from "@/src/hooks/useCategories";

export default function CategoriasPage() {
  const { data: categories } = useCategories();

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold">Colecciones</h1>
      <ul>{categories?.map((category) => CollectionCard({ category }))}</ul>
    </div>
  );
}
