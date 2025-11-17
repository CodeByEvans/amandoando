"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SiteHeader } from "@/src/components/site-header";
import { SiteFooter } from "@/src/components/site-footer";
import { ProductCard } from "@/src/components/product-card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Slider } from "@/src/components/ui/slider";

const tags = [
  "Diarios de oración",
  "Cuadernos de línea",
  "Cuadernos de organización",
];

const products = [
  {
    id: 1,
    name: "Diario de Oración Floral",
    price: 15.99,
    image: "/floral-prayer-journal.png",
    rating: 4.8,
    reviews: 24,
    tag: "Diarios de oración",
  },
  {
    id: 2,
    name: "Cuaderno de Líneas Bendiciones",
    price: 12.5,
    image: "/lined-notebook-blessings.png",
    rating: 4.6,
    reviews: 18,
    tag: "Cuadernos de línea",
  },
  {
    id: 3,
    name: "Planificador de Fe",
    price: 18.99,
    image: "/faith-planner-organizer.png",
    rating: 4.9,
    reviews: 32,
    tag: "Cuadernos de organización",
  },
  {
    id: 4,
    name: "Diario Minimalista de Oración",
    price: 14.99,
    image: "/minimalist-prayer-journal.png",
    rating: 4.7,
    reviews: 21,
    tag: "Diarios de oración",
  },
  {
    id: 5,
    name: "Cuaderno Versículos Bíblicos",
    price: 13.99,
    image: "/lined-notebook-bible-verses.png",
    rating: 4.5,
    reviews: 15,
    tag: "Cuadernos de línea",
  },
  {
    id: 6,
    name: "Planificador Semanal Cristiano",
    price: 16.99,
    image: "/christian-weekly-planner.png",
    rating: 4.8,
    reviews: 28,
    tag: "Cuadernos de organización",
  },
];

export default function CuadernosPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedTag, setSelectedTag] = useState<string>(
    searchParams.get("tag") || ""
  );
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = products.filter((product) => {
    const matchesTag = !selectedTag || product.tag === selectedTag;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesTag && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const updateURL = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    router.push(`/cuadernos?${params.toString()}`);
  };

  const handleTagFilter = (tag: string) => {
    const newTag = selectedTag === tag ? "" : tag;
    setSelectedTag(newTag);
    updateURL(newTag);
  };

  useEffect(() => {
    setSelectedTag(searchParams.get("tag") || "");
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-6">
          <span>Inicio</span> <span className="mx-2">/</span>{" "}
          <span className="text-pink-600 font-medium">Cuadernos</span>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Cuadernos</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra colección de cuadernos cristianos para organizar tu
            vida espiritual y diaria
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Filtros
              </h3>

              {/* Tag Filters */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Categorías</h4>
                <div className="space-y-2">
                  {tags.map((tag) => (
                    <Button
                      key={tag}
                      variant={selectedTag === tag ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleTagFilter(tag)}
                      className={`w-full justify-start text-left ${
                        selectedTag === tag
                          ? "bg-pink-500 hover:bg-pink-600 text-white"
                          : "hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200"
                      }`}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">
                  Rango de Precio
                </h4>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={50}
                  step={1}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>€{priceRange[0]}</span>
                  <span>€{priceRange[1]}</span>
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedTag || priceRange[0] > 0 || priceRange[1] < 50) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedTag("");
                    setPriceRange([0, 50]);
                    updateURL("");
                  }}
                  className="w-full"
                >
                  Limpiar filtros
                </Button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">
                  {sortedProducts.length} productos
                </span>
                {selectedTag && (
                  <Badge
                    variant="secondary"
                    className="bg-pink-100 text-pink-700"
                  >
                    {selectedTag}
                  </Badge>
                )}
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Destacados</SelectItem>
                  <SelectItem value="price-low">
                    Precio: Menor a Mayor
                  </SelectItem>
                  <SelectItem value="price-high">
                    Precio: Mayor a Menor
                  </SelectItem>
                  <SelectItem value="rating">Mejor Valorados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No se encontraron productos con los filtros seleccionados
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedTag("");
                    setPriceRange([0, 50]);
                    updateURL("");
                  }}
                  className="mt-4"
                >
                  Ver todos los productos
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
