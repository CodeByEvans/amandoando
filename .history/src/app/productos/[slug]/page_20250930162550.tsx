import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb";
import {
  Heart,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  Share2,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { notFound } from "next/navigation";
import { useCart } from "@/src/contexts/cart-context";

import { useFavorites } from "@/src/contexts/favorites-context";
import { useProducts } from "@/src/hooks/useProducts";
import EmblaCarousel from "@/src/components/EmblaCarousel/EmblaCarousel";
import React from "react";
import ProductPageContent from "@/src/components/ProductPage/ProductPageContent";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default async function ProductPageSSR({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 w-3/4 mx-auto">
      <ProductPageContent slug={slug} />
    </div>
  );
}
