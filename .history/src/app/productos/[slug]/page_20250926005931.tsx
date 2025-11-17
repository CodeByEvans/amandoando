"use client";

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
import { SiteHeader } from "@/src/components/site-header";
import { SiteFooter } from "@/src/components/site-footer";
import { useFavorites } from "@/src/contexts/favorites-context";

// Mock product data with slugs - in a real app this would come from a database
const products = {
  "diario-gratitud-floral": {
    id: "1",
    slug: "diario-gratitud-floral",
    name: "Diario de Gratitud Floral",
    price: 24.99,
    originalPrice: 29.99,
    category: "Cuadernos",
    subcategory: "Diarios de oración",
    description:
      "Un hermoso diario de gratitud con diseños florales inspiradores. Perfecto para registrar tus bendiciones diarias y momentos de reflexión espiritual.",
    features: [
      "200 páginas de papel de alta calidad",
      "Diseño floral en tonos pastel",
      "Encuadernación resistente",
      "Cinta marcapáginas incluida",
      "Tamaño A5 (14.8 x 21 cm)",
    ],
    images: [
      "/placeholder.svg?height=500&width=500&text=Diario+Floral+1",
      "/placeholder.svg?height=500&width=500&text=Diario+Floral+2",
      "/placeholder.svg?height=500&width=500&text=Diario+Floral+3",
    ],
    badge: "Nuevo",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    stock: 15,
  },
  "set-stickers-versiculos": {
    id: "2",
    slug: "set-stickers-versiculos",
    name: "Set de Stickers Versículos",
    price: 12.99,
    category: "Pegatinas",
    subcategory: "Pack pegatinas",
    description:
      "Colección de pegatinas con versículos bíblicos inspiradores. Ideales para decorar cuadernos, planners o cualquier superficie.",
    features: [
      "50 pegatinas diferentes",
      "Versículos en español",
      "Material resistente al agua",
      "Fácil de despegar y pegar",
      "Diseños coloridos y modernos",
    ],
    images: [
      "/placeholder.svg?height=500&width=500&text=Stickers+Versiculos+1",
      "/placeholder.svg?height=500&width=500&text=Stickers+Versiculos+2",
    ],
    badge: "Bestseller",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    stock: 32,
  },
  "agenda-2024-fe-esperanza": {
    id: "3",
    slug: "agenda-2024-fe-esperanza",
    name: "Agenda 2024 'Fe y Esperanza'",
    price: 19.99,
    originalPrice: 24.99,
    category: "Cuadernos",
    subcategory: "Cuadernos de organización",
    description:
      "Agenda anual con versículos inspiradores para cada mes. Organiza tu año con fe y propósito.",
    features: [
      "Planificación mensual y semanal",
      "Versículo del mes",
      "Páginas para notas y reflexiones",
      "Calendario 2024 completo",
      "Tapa dura con acabado mate",
    ],
    images: [
      "/placeholder.svg?height=500&width=500&text=Agenda+2024+1",
      "/placeholder.svg?height=500&width=500&text=Agenda+2024+2",
      "/placeholder.svg?height=500&width=500&text=Agenda+2024+3",
    ],
    badge: "Oferta",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    stock: 8,
  },
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products[params.slug as keyof typeof products];
  const { dispatch } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!product) {
    notFound();
  }

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category,
      },
    });
  };

  const handleFavoriteToggle = () => {
    toggleFavorite({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      category: product.category,
      slug: product.slug,
    });
  };

  const relatedProducts = Object.values(products)
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/${product.category.toLowerCase()}`}>
                {product.category}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.badge && (
                <Badge
                  className={`absolute top-4 left-4 ${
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
            </div>

            {/* Thumbnail images */}
            <div className="flex gap-4">
              {product.images.slice(1).map((image, index) => (
                <div
                  key={index}
                  className="relative w-20 h-20 bg-white rounded-lg overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-pink-600 font-medium mb-2">
                {product.subcategory}
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-gray-600">{product.rating}</span>
                </div>
                <span className="text-gray-500">
                  ({product.reviews} reseñas)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-gray-800">
                  €{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    €{product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <Badge variant="destructive">
                    -
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    %
                  </Badge>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">
                Características:
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-pink-500 mr-2">•</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium text-gray-700">Cantidad:</span>
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">1</span>
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-gray-500">
                  {product.stock} disponibles
                </span>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 bg-pink-500 hover:bg-pink-600 text-white"
                  onClick={addToCart}
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Añadir al carrito
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={`border-pink-200 hover:bg-pink-50 bg-transparent transition-colors ${
                    isFavorite(product.id)
                      ? "text-pink-600 bg-pink-50"
                      : "text-pink-600"
                  }`}
                  onClick={handleFavoriteToggle}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isFavorite(product.id) ? "fill-current" : ""
                    }`}
                  />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-white/80 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">
                  Envío gratis en pedidos superiores a €30
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">
                  Compra 100% segura
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-600">
                  Devoluciones gratuitas hasta 30 días
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Productos relacionados
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Card
                  key={relatedProduct.id}
                  className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
                >
                  <Link href={`/productos/${relatedProduct.slug}`}>
                    <div className="relative">
                      <Image
                        src={relatedProduct.images[0] || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {relatedProduct.badge && (
                        <Badge
                          className={`absolute top-3 left-3 ${
                            relatedProduct.badge === "Nuevo"
                              ? "bg-green-500"
                              : relatedProduct.badge === "Bestseller"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          } text-white`}
                        >
                          {relatedProduct.badge}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-gray-600 ml-1">
                            {relatedProduct.rating}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-gray-800">
                            €{relatedProduct.price}
                          </span>
                          {relatedProduct.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              €{relatedProduct.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
