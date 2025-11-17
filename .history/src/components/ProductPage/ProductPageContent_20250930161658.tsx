"use client";
import {
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Shield,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import EmblaCarousel from "../EmblaCarousel/EmblaCarousel";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";
import Image from "next/image";
import { useProducts } from "@/src/hooks/useProducts";
import NotFound from "@/src/app/productos/[slug]/not-found";
import { Badge } from "../ui/badge";
import { useCart } from "@/src/contexts/cart-context";
import { useFavorites } from "@/src/contexts/favorites-context";

export default function ProductPageContent({ slug }: { slug: string }) {
  const { data: productResponse } = useProducts();
  const products = productResponse?.products || [];
  const product = products.find((p) => p.slug === slug);
  const { dispatch } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!product) {
    return <NotFound />;
  }

  const addToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category.name,
      },
    });
  };

  const handleFavoriteToggle = () => {
    toggleFavorite(product);
  };

  const relatedProducts = Object.values(
    products.filter(
      (p) => p.category.id === product?.category.id && p.id !== product.id
    )
  ).slice(0, 3);

  return (
    // Reducción de padding vertical (py-8 a py-6)
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumbs: Margen reducido (mb-8 a mb-4) */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          {/* ... (Breadcrumb content) ... */}
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/colecciones/${product.category.slug}`}>
              {product.category.name}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Main Grid: Gap reducido (gap-12 a gap-6) y margen inferior (mb-16 a mb-8) */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Product Images: Espaciado reducido (space-y-4 a space-y-3) */}
        <div className="space-y-3">
          <EmblaCarousel images={product.images} options={{ loop: true }} />
        </div>

        {/* Product Info: Espaciado general reducido (space-y-6 a space-y-4) */}
        <div className="space-y-4">
          <div>
            {/* Margen reducido (mb-2 a mb-1) */}
            <p className="text-pink-600 font-medium mb-1">
              {product.category.name}
            </p>
            {/* Título más pequeño (text-3xl/4xl a text-2xl/3xl) */}
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3">
              {product.name}
            </h1>

            {/* Rating: Gap y margen reducidos */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    // Íconos más pequeños (h-5 w-5 a h-4 w-4)
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm text-gray-600">
                  {product.rating}
                </span>
              </div>
              <span className="text-sm text-gray-500">
                ({product.reviews} reseñas)
              </span>
            </div>

            {/* Price: Texto y margen reducidos */}
            <div className="flex items-center gap-3 mb-4">
              {/* Precio principal más pequeño (text-3xl a text-2xl) */}
              <span className="text-2xl font-bold text-gray-800">
                {product.price}€
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through">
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

          {/* Description: Margen reducido y texto ligeramente más pequeño */}
          <div>
            <p className="text-sm text-gray-600 leading-normal mb-4 line-clamp-3">
              {product.description}
            </p>
          </div>

          {/* Features: Espaciado reducido */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">
              Características:
            </h3>
            <ul className="space-y-1">
              {product.features.map((feature, index) => (
                // Clases de texto más pequeñas
                <li className="flex items-start text-sm" key={index}>
                  <span className="text-pink-500 mr-2">•</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity and Add to Cart: Espaciado reducido */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-medium text-sm text-gray-700">
                Cantidad:
              </span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                {/* Botones de cantidad más pequeños (h-10 w-10 a h-8 w-8) */}
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="px-3 py-1 min-w-[2.5rem] text-center text-sm">
                  1
                </span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <span className="text-xs text-gray-500">
                {product.stock} disponibles
              </span>
            </div>

            {/* Botones principales: Tamaño reducido (size="lg" a size="md") */}
            <div className="flex gap-3">
              <Button
                size="sm"
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white h-10"
                onClick={addToCart}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Añadir al carrito
              </Button>
              {/* Íconos más pequeños */}
              <Button
                variant="outline"
                size="sm"
                className={`border-pink-200 hover:bg-pink-50 bg-transparent transition-colors h-10 ${
                  isFavorite(product.id)
                    ? "text-pink-600 bg-pink-50"
                    : "text-pink-600"
                }`}
                onClick={handleFavoriteToggle}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorite(product.id) ? "fill-current" : ""
                  }`}
                />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent h-10"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Shipping Info: Padding reducido (p-4 a p-3) y espacio entre ítems reducido (space-y-3 a space-y-2) */}
          <div className="bg-white/80 rounded-lg p-3 space-y-2">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-green-600" />
              <span className="text-xs text-gray-600">
                Envío gratis en pedidos superiores a €30
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-gray-600">Compra 100% segura</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-purple-600" />
              <span className="text-xs text-gray-600">
                Devoluciones gratuitas hasta 30 días
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products: Margen y tamaño de título reducidos */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Productos relacionados
          </h2>
          {/* Grid gap reducido (gap-6 a gap-4) */}
          <div className="grid md:grid-cols-3 gap-4">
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
                      // Altura de imagen reducida (h-48 a h-40)
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {relatedProduct.badge && (
                      <Badge
                        className={`absolute top-2 left-2 text-xs ${
                          // Posición y tamaño reducidos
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
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm text-gray-800 mb-1 line-clamp-2">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center mb-1">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />{" "}
                        {/* Ícono más pequeño */}
                        <span className="text-xs text-gray-600 ml-1">
                          {relatedProduct.rating}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <span className="text-base font-bold text-gray-800">
                          €{relatedProduct.price}
                        </span>
                        {relatedProduct.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">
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
  );
}
