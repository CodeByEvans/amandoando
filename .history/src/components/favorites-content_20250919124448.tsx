"use client";

import { useFavorites } from "@/src/contexts/favorites-context";
import { ProductCard } from "@/src/components/product-card";
import { Button } from "@/src/components/ui/button";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

export function FavoritesContent() {
  const { state, dispatch } = useFavorites();

  const clearAllFavorites = () => {
    dispatch({ type: "CLEAR_FAVORITES" });
  };

  if (state.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
            <Heart className="h-16 w-16 text-pink-300 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Tu lista de favoritos está vacía
            </h1>
            <p className="text-gray-600 mb-6">
              Explora nuestros productos y añade tus favoritos haciendo clic en
              el corazón
            </p>
            <Link href="/productos">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Explorar productos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Mis Favoritos
          </h1>
          <p className="text-gray-600">
            {state.items.length}{" "}
            {state.items.length === 1 ? "producto" : "productos"} en tu lista de
            favoritos
          </p>
        </div>
        {state.items.length > 0 && (
          <Button
            variant="outline"
            onClick={clearAllFavorites}
            className="border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent"
          >
            Limpiar favoritos
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {state.items.map((item) => (
          <ProductCard
            key={item.id}
            product={{
              id: item.id,
              slug: item.slug,
              name: item.name,
              price: item.price,
              originalPrice: item.originalPrice,
              image: item.image,
              rating: 4.5, // Default rating for favorites
              reviews: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}
