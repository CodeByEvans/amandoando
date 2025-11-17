"use client";
import CollectionCard from "@/src/components/Collections/CollectionCard";
import { useCategories } from "@/src/hooks/useCategories";

export default function CategoriasPage() {
  const { data: categories } = useCategories();

  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <h1 className="text-3xl font-bold">Colecciones</h1>
      <ul>{categories?.map((category) => CollectionCard({ category }))}</ul>
    </div>
  );
}
