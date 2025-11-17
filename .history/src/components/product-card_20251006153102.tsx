"use client";

import type React from "react";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Heart, Star } from "lucide-react";
import { useCart } from "@/src/contexts/cart-context";
import { useFavorites } from "@/src/contexts/favorites-context";
import { useToast } from "@/src/contexts/toast-context";
import { Product } from "../types/product";
import { useEffect, useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [imageIndex, setImageIndex] = useState(0);
  const numOfImages = product.images?.length || 0;
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!hovering || numOfImages < 2) return;

    const interval = setInterval(() => {
      setImageIndex((prevIndex) => (prevIndex + 1) % numOfImages);
    }, 1000);

    return () => clearInterval(interval);
  }, [hovering, numOfImages]);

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
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent event bubbling to avoid navigation

    toggleFavorite(product);
  };

  const productUrl = `/productos/${product.slug || product.id}`;

  return (
    <Card
      className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
      onMouseEnter={() => {
        setHovering(true);
        if (numOfImages > 1) {
          setImageIndex(1);
        }
      }}
      onMouseLeave={() => {
        setHovering(false);
        setImageIndex(0);
      }}
    >
      <div className="relative">
        <Link
          href={productUrl}
          className="block relative h-48 w-full overflow-hidden"
        >
          <div className="relative w-full h-full">
            <AnimatePresence mode="sync">
              <motion.img
                key={imageIndex}
                src={product.images?.[imageIndex] || "/placeholder.svg"}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover "
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </AnimatePresence>
          </div>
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
          <h3 className="relative inline-block font-semibold text-gray-800 mb-2 line-clamp-2 transition-colors duration-300 hover:text-pink-600 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-pink-600 after:transition-all after:duration-500 hover:after:w-full">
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
            className="bg-[#fe9fb7] hover:bg-[#f78aa8] text-white rounded-full shadow-md transition-transform hover:scale-105"
            onClick={addToCart}
          >
            Añadir
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
