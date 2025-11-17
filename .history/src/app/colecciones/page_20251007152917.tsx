"use client";
import CollectionCard from "@/src/components/Collections/CollectionCard";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb";
import { useCategories } from "@/src/hooks/useCategories";
import { motion } from "framer-motion";

export default function CategoriasPage() {
  const { data: categories } = useCategories();

  const categoriesToShow = categories?.filter(
    (category) => category.type === "category"
  );

  return (
    <motion.section className="container mx-auto px-4 py-16">
      <div className="mb-8 text-center flex items-center justify-center flex-col">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbPage>
              <BreadcrumbLink>Colecciones</BreadcrumbLink>
            </BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-3xl font-bold">Colecciones</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {categoriesToShow?.map((category) => (
          <CollectionCard key={category.id} category={category} />
        ))}
      </div>
    </motion.section>
  );
}
