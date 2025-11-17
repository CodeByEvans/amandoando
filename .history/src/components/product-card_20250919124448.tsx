"use client";

import type React from "react";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Heart, Star } from "lucide-react";
import { useCart } from "@/src/contexts/cart-context";
import { useFavorites } from "@/src/contexts/favorites-context";
import { useToast } from "@/src/contexts/toast-context";

interface Product {
  id: string;
  slug?: string; // Added slug property for SEO-friendly URLs
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent event bubbling
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: "Productos",
      },
    });
    addToast(`${product.name} añadido al carrito`, "success");
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent event bubbling to avoid navigation
    const wasAlreadyFavorite = isFavorite(product.id);

    toggleFavorite({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: "Productos",
      slug: product.slug,
    });

    if (wasAlreadyFavorite) {
      addToast(`${product.name} eliminado de favoritos`, "info");
    } else {
      addToast(`${product.name} añadido a favoritos`, "success");
    }
  };

  const productUrl = `/productos/${product.slug || product.id}`;

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
      <div className="relative">
        <Link href={productUrl}>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        </Link>
        {product.badge && (
          <Badge
            className={`absolute top-3 left-3 ${
              product.badge === "Nuevo"
                ? "bg-green-500"
                : product.badge === "Bestseller"
                ? "bg-yellow-500"
                : "bg-red-500"
            } text-white`}
          >
            {product.badge}
          </Badge>
        )}
        <Button
          size="icon"
          variant="ghost"
          className={`absolute top-3 right-3 bg-white/80 hover:bg-white transition-colors ${
            isFavorite(product.id)
              ? "text-pink-600"
              : "text-gray-600 hover:text-pink-600"
          }`}
          onClick={handleFavoriteToggle}
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite(product.id) ? "fill-current" : ""
            }`}
          />
        </Button>
      </div>
      <CardContent className="p-4">
        <Link href={productUrl}>
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-pink-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
            <span className="text-sm text-gray-400 ml-1">
              ({product.reviews})
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-800">
              €{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                €{product.originalPrice}
              </span>
            )}
          </div>
          <Button
            size="sm"
            className="bg-pink-500 hover:bg-pink-600 text-white rounded-full"
            onClick={addToCart}
          >
            Añadir
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
