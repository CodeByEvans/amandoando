"use client";

import type React from "react";
import { useFavorites } from "@/src/contexts/favorites-context";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/src/components/ui/sheet";
import { Heart, Search, Menu, User, ShoppingCart, Star } from "lucide-react";
import { CartSidebar } from "@/src/components/cart-sidebar";
import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCategories } from "../hooks/useCategories";
import { Product } from "../types/product";
import { useProducts } from "../hooks/useProducts";
import LoadingLayout from "./Layout/loading-layout";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const { state: favoritesState } = useFavorites();

  const { data: categories, isError: categoriesError } = useCategories();

  const { data: productResponse, isError: productsError } = useProducts();
  const products = useMemo(
    () => productResponse?.products || [],
    [productResponse]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim().length > 0) {
        const filtered = products
          .filter(
            (product) =>
              product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.category.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
          )
          .slice(0, 5);
        setTimeout(() => {
          setFilteredProducts(filtered);
          setShowSuggestions(true);
        }, 100);
      } else {
        setTimeout(() => {
          setShowSuggestions(false);
        }, 100);
      }
    });
    return () => clearTimeout(timer);
  }, [searchQuery, products]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (categoriesError || productsError) {
    return <div>Error loading categories</div>;
  }

  const navigationItems = categories?.map((category) => ({
    name: category.name,
    href:
      category.type === "page"
        ? `/${category.slug}`
        : `/colecciones/${category.slug}`,
    type: category.type,
  }));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        `/productos?search=${encodeURIComponent(searchQuery.trim())}`
      );
      setShowSuggestions(false);
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(e as any);
    }
  };

  const handleSuggestionClick = (product: Product) => {
    router.push(`/productos/${product.slug}`);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
      {/* CAPA 1: Logo + Búsqueda + Iconos */}
      <div className="border-b border-pink-50">
        <div className="container mx-auto px-auto max-w-6xl py-3 md:px-auto md:max-w-3xl lg:max-w-6xl">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.jpg"
                alt="Amando & Orando Logo"
                width={160}
                height={80}
                className="h-24 w-auto"
              />
            </Link>

            {/* Barra de Búsqueda Central */}
            <div ref={searchRef} className="w-full max-w-md">
              <form
                onSubmit={handleSearch}
                className="flex items-center bg-gray-50 rounded-full px-4 py-2 shadow-sm border border-gray-200 hover:shadow-md transition-shadow w-full"
              >
                <Search className="h-5 w-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleSearchKeyPress}
                  className="bg-transparent border-none outline-none text-sm flex-1 placeholder:text-gray-400"
                />
              </form>

              {showSuggestions && filteredProducts.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
                  {filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleSuggestionClick(product)}
                      className="w-full px-4 py-3 text-left hover:bg-pink-50 border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {product.category.name}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-pink-600">
                          €{product.price}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Iconos de Usuario */}
            <div className="flex items-center space-x-2">
              {/* Usuario */}
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full"
              >
                <User className="h-5 w-5" />
              </Button>

              {/* Favoritos */}
              <Link href="/favoritos">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full relative"
                >
                  <Heart className="h-5 w-5" />
                  {favoritesState.items.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {favoritesState.items.length}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Carrito */}
              <CartSidebar />

              {/* Mobile Menu Button */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-full"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="flex flex-col space-y-4 mt-8">
                    <Link href="/" className="flex items-center mb-8">
                      <Image
                        src="/images/logo.jpg"
                        alt="Amando Logo"
                        width={160}
                        height={80}
                        className="h-14 w-auto"
                      />
                    </Link>

                    {/* Mobile Search */}
                    <form
                      onSubmit={handleSearch}
                      className="flex items-center bg-gray-50 rounded-full px-4 py-2 mb-6"
                    >
                      <Search className="h-4 w-4 text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={handleSearchKeyPress}
                        className="bg-transparent border-none outline-none text-sm flex-1"
                      />
                    </form>

                    {/* Mobile Navigation */}
                    <nav className="flex flex-col space-y-4">
                      {navigationItems?.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-gray-700 hover:text-pink-600 font-medium transition-colors py-2 px-4 rounded-lg hover:bg-pink-50"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </nav>

                    {/* Mobile Actions */}
                    <div className="border-t border-gray-200 pt-6 mt-8">
                      <div className="flex flex-col space-y-4">
                        <Link
                          href="/favoritos"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <Button
                            variant="outline"
                            className="justify-start border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent w-full"
                          >
                            <Heart className="h-4 w-4 mr-2" />
                            Mis favoritos ({favoritesState.items.length})
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>

      {/* CAPA 2: Navegación Principal */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4 py-2">
          <nav className="flex justify-center">
            <ul className="flex items-center space-x-10">
              {navigationItems?.map((item) =>
                item.type === "trend" ? (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-pink-600 hover:scale-105 transition-transform ease-in font-medium transition-colors flex items-center space-x-1 bg-[#f4b7e5] px-3 py-1 rounded-full "
                    >
                      <Star className="h-4 w-4" />
                      <span className="pl-1">{item.name}</span>
                    </Link>
                  </li>
                ) : (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
