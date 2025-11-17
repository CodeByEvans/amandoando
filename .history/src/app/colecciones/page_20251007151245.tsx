"use client";
import CollectionCard from "@/src/components/Collections/CollectionCard";
import { useCategories } from "@/src/hooks/useCategories";

export default function CategoriasPage() {
  const { data: categories } = useCategories();

  const categoriesToShow = categories?.filter(
    (category) => category.type === "category"
  );

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold">Colecciones</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {categoriesToShow?.map((category) => (
          <CollectionCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
