"use client";
import { ProductCard } from "@/src/components/product-card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";

import { Slider } from "@/src/components/ui/slider";
import { useCategories } from "@/src/hooks/useCategories";
import { useProducts } from "@/src/hooks/useProducts";
import { Tag } from "@/src/types/tags";
import { ChevronDown, ChevronLeft, ChevronRight, Filter } from "lucide-react";

import Link from "next/link";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function CategoriaPage() {
  const params = useParams();
  const slug = params.slug;
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedTag, setSelectedTag] = useState<Tag | null>(null);
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState("featured");
  const [filter, setFilter] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const {
    data: productResponse,
    isLoading: productsLoading,
    isError: productsError,
  } = useProducts();

  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useCategories();

  useEffect(() => {
    const tagSlug = searchParams.get("tag");
    const category = categories?.find((cat) => cat.slug === slug);
    const tag = category?.tags?.find((t) => t.slug === tagSlug) || null;
    setSelectedTag(tag);
  }, [searchParams]);

  if (productsLoading || categoriesLoading) {
    return <div>Loading...</div>;
  }

  if (productsError || categoriesError) {
    return <div>Error</div>;
  }

  const products = productResponse?.products || [];

  const filteredProducts =
    products?.filter((product) => {
      const matchesTag =
        !selectedTag ||
        product.tags?.some((tag) => {
          const tagId = typeof tag === "object" ? tag.id : tag;
          return tagId === selectedTag.id;
        });
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      const matchesCategory = product.category.slug === slug;
      return matchesTag && matchesPrice && matchesCategory;
    }) || [];

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  });

  const category = categories?.find((cat) => cat.slug === slug);

  const updateURL = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    router.push(`/colecciones/${slug}?${params.toString()}`);
  };

  const handleTagFilter = (tag: Tag) => {
    const newTag = selectedTag === tag ? null : tag;
    setSelectedTag(newTag);
    updateURL(newTag ? newTag.slug : "");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <main className="container mx-auto px-4 py-8 w-3/4">
        {/* Breadcrumb */}
        <nav className="text-sm mb-4" aria-label="Breadcrumb">
          <span>
            <Link href={"/"}>Inicio</Link>
          </span>
          <span className="mx-2">/</span>
          <span>
            <Link href={"/categorias"}>Categorías</Link>
          </span>
          <span className="mx-2">/</span>
          <span className="font-medium">{category?.name}</span>
        </nav>
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {category?.name}
          </h1>
          <p className="text-gray-600">{category?.description}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Product List + Filtro lateral */}
          <div className="w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div className="flex items-center gap-2">
                <Sheet
                  open={isSheetOpen}
                  onOpenChange={(open) => {
                    setIsSheetOpen(open);
                    if (!open) setFilter("");
                  }}
                >
                  <SheetTrigger asChild>
                    <Button variant="outline">
                      {" "}
                      <Filter className="h-4 w-4" />
                      Mostrar filtros
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-sm">
                    <SheetHeader className="mb-4 border-b pb-4 pt-28">
                      {filter === "" ? (
                        <SheetTitle className="text-xl font-medium">
                          Filtros
                        </SheetTitle>
                      ) : (
                        <SheetTitle className="text-xl font-medium">
                          <div className="flex items-center justify-between">
                            {filter === "tags" ? "Etiquetas" : "Precio"}
                            <div className="ml-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setFilter("")}
                                className="text-gray-600 hover:text-pink-600 w-full"
                              >
                                <ChevronLeft className="h-5 w-5" />
                                <span>Todos los filtros</span>
                              </Button>
                            </div>
                          </div>
                        </SheetTitle>
                      )}
                    </SheetHeader>

                    {filter === "" && (
                      <ul>
                        <li>
                          <Button
                            variant="ghost"
                            className="group p-0 mb-4 text-lg w-full hover:bg-transparent"
                            onClick={() => setFilter("tags")}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span>Etiquetas</span>
                              <ChevronRight className="h-5 w-5 ml-2 transition-transform group-hover:-translate-x-1" />
                            </div>
                          </Button>
                        </li>
                        <li>
                          <Button
                            variant="ghost"
                            className="group p-0 mb-4 text-lg w-full hover:bg-transparent"
                            onClick={() => setFilter("price")}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span>Precio</span>
                              <ChevronRight className="h-5 w-5 ml-2 transition-transform group-hover:-translate-x-1" />
                            </div>
                          </Button>
                        </li>
                      </ul>
                    )}

                    {filter === "tags" && (category?.tags || []).length > 0 && (
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2">
                          {category?.tags?.map((tag) => (
                            <Button
                              key={tag.name}
                              variant={
                                selectedTag && selectedTag === tag
                                  ? "default"
                                  : "outline"
                              }
                              onClick={() => handleTagFilter(tag)}
                            >
                              {tag.name}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                    {filter === "price" && (
                      <div className="mb-6">
                        <Slider
                          value={priceRange}
                          onValueChange={setPriceRange}
                          min={0}
                          max={50}
                          step={1}
                          className="mb-2"
                        />
                        <div className="flex justify-between mt-2">
                          <span>{priceRange[0]}€</span>
                          <span>{priceRange[1]}€</span>
                        </div>
                      </div>
                    )}

                    {/* Clear Filters */}
                    {(selectedTag ||
                      priceRange[0] > 0 ||
                      priceRange[1] < 50) && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedTag(null);
                          setPriceRange([0, 50]);
                          updateURL("");
                        }}
                        className="w-full"
                      >
                        Limpiar filtros
                      </Button>
                    )}
                  </SheetContent>
                </Sheet>

                {selectedTag && (
                  <Badge
                    variant="secondary"
                    className="bg-pink-100 text-pink-700"
                  >
                    {selectedTag.name}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-4">
                <span className="text-gray-600 text-sm">
                  {sortedProducts.length} articulos disponibles
                </span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Ordenar por..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Destacados</SelectItem>
                    <SelectItem value="price-low">
                      Precio: Bajo a Alto
                    </SelectItem>
                    <SelectItem value="price-high">
                      Precio: Alto a Bajo
                    </SelectItem>
                    <SelectItem value="rating">Mejor valorados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
                  No se encontraron productos que coincidan con los filtros
                  seleccionados.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedTag(null);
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
    </div>
  );
}
