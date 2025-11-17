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
import { Product } from "../../types/product";
import { useProducts } from "@/src/hooks/useProducts";

const categories = ["Cuadernos", "Marcapáginas", "Pegatinas", "Regalos"];

const categoryTags = {
  Cuadernos: [
    "Diarios de oración",
    "Cuadernos de línea",
    "Cuadernos de organización",
  ],
  Marcapáginas: [],
  Pegatinas: ["Pack pegatinas", "Pegatinas waterproof"],
  Regalos: ["Cajas de regalo", "Tarjetas de felicitación"],
};

export default function ProductosPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("categoria") || ""
  );
  const [selectedTag, setSelectedTag] = useState<string>(
    searchParams.get("tag") || ""
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    searchParams.get("search") || ""
  );
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("featured");

  const { data: allProducts, isLoading, isError } = useProducts();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;

  // Get available tags based on selected category
  const availableTags = selectedCategory
    ? categoryTags[selectedCategory as keyof typeof categoryTags]
    : [];

  const filteredProducts = (allProducts as Product[]).filter(
    (product: Product) => {
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      // 1. Lógica de filtrado por tag (corregida)
      const matchesTag =
        !selectedTag ||
        product.tags?.some((tagObject) => tagObject.name === selectedTag);

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      // 2. Lógica de búsqueda por tag (corregida)
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags?.some((tag) =>
          tag.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesTag && matchesPrice && matchesSearch;
    }
  );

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

  const updateURL = (categoria: string, tag: string, search = "") => {
    const params = new URLSearchParams();
    if (categoria) params.set("categoria", categoria);
    if (tag) params.set("tag", tag);
    if (search) params.set("search", search);
    router.push(`/productos?${params.toString()}`);
  };

  const handleCategoryFilter = (category: string) => {
    const newCategory = selectedCategory === category ? "" : category;
    setSelectedCategory(newCategory);
    setSelectedTag(""); // Reset tag when category changes
    updateURL(newCategory, "", searchQuery);
  };

  const handleTagFilter = (tag: string) => {
    const newTag = selectedTag === tag ? "" : tag;
    setSelectedTag(newTag);
    updateURL(selectedCategory, newTag, searchQuery);
  };

  useEffect(() => {
    setSelectedCategory(searchParams.get("categoria") || "");
    setSelectedTag(searchParams.get("tag") || "");
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-6">
          <span>Inicio</span> <span className="mx-2">/</span>{" "}
          <span className="text-pink-600 font-medium">Todos los productos</span>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {searchQuery
              ? `Resultados para "${searchQuery}"`
              : "Todos los productos"}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {searchQuery
              ? `Encontramos ${sortedProducts.length} productos relacionados con tu búsqueda`
              : "Descubre toda nuestra colección de papelería cristiana para expresar tu fe"}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Filtros
              </h3>

              {/* Category Filters */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Categorías</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={
                        selectedCategory === category ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => handleCategoryFilter(category)}
                      className={`w-full justify-start text-left ${
                        selectedCategory === category
                          ? "bg-pink-500 hover:bg-pink-600 text-white"
                          : "hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200"
                      }`}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Tag Filters - Only show if category is selected and has tags */}
              {selectedCategory && availableTags.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-3">Etiquetas</h4>
                  <div className="space-y-2">
                    {availableTags.map((tag) => (
                      <Button
                        key={tag}
                        variant={selectedTag === tag ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleTagFilter(tag)}
                        className={`w-full justify-start text-left text-xs ${
                          selectedTag === tag
                            ? "bg-purple-500 hover:bg-purple-600 text-white"
                            : "hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200"
                        }`}
                      >
                        {tag}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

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
              {(selectedCategory ||
                selectedTag ||
                searchQuery ||
                priceRange[0] > 0 ||
                priceRange[1] < 50) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedTag("");
                    setSearchQuery("");
                    setPriceRange([0, 50]);
                    router.push("/productos");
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
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-gray-600">
                  {sortedProducts.length} productos
                </span>
                {searchQuery && (
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-700"
                  >
                    Búsqueda: {searchQuery}
                  </Badge>
                )}
                {selectedCategory && (
                  <Badge
                    variant="secondary"
                    className="bg-pink-100 text-pink-700"
                  >
                    {selectedCategory}
                  </Badge>
                )}
                {selectedTag && (
                  <Badge
                    variant="secondary"
                    className="bg-purple-100 text-purple-700"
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
                  {searchQuery
                    ? `No se encontraron productos para "${searchQuery}"`
                    : "No se encontraron productos con los filtros seleccionados"}
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedTag("");
                    setSearchQuery("");
                    setPriceRange([0, 50]);
                    router.push("/productos");
                  }}
                  className="mt-4"
                >
                  Ver todos los productos
                </Button>
              </div>
            )}

            {/* Pagination could go here */}
            {sortedProducts.length > 12 && (
              <div className="flex justify-center mt-8">
                <Button
                  variant="outline"
                  className="border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent"
                >
                  Cargar más productos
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
