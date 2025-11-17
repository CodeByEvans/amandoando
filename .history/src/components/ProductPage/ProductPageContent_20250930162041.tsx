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
    // Padding vertical un poco más generoso que la versión muy pequeña
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs: Vuelve a mb-8 para un poco más de espacio */}
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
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

      {/* Main Grid: Vuelve a gap-12 para pantallas grandes, mb-16 para un buen espacio */}
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images: space-y-4 es un buen balance */}
        <div className="space-y-4">
          <EmblaCarousel images={product.images} options={{ loop: true }} />
        </div>

        {/* Product Info: space-y-6 es el valor original, pero probamos con space-y-5 */}
        <div className="space-y-5">
          <div>
            <p className="text-pink-600 font-medium mb-2">
              {" "}
              {/* mb-2 es un buen balance */}
              {product.category.name}
            </p>
            {/* Título un poco más grande que la versión mini, pero no tan grande como el original */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              {product.name}
            </h1>

            {/* Rating: Mantener h-5 w-5 para iconos, margen reducido */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      // Vuelve al tamaño original
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-2 text-gray-600">{product.rating}</span>{" "}
                {/* Texto de rating original */}
              </div>
              <span className="text-gray-500">({product.reviews} reseñas)</span>{" "}
              {/* Texto de reseñas original */}
            </div>

            {/* Price: Vuelve al tamaño original */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-gray-800">
                {product.price}€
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

          {/* Description: Texto y margen de descripción a valores intermedios */}
          <div>
            <p className="text-gray-600 leading-relaxed mb-6 line-clamp-4">
              {" "}
              {/* Aumenta a line-clamp-4 o quítalo */}
              {product.description}
            </p>
          </div>

          {/* Features: Espaciado y texto a valores intermedios */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3 text-base">
              {" "}
              {/* Base es más grande que sm */}
              Características:
            </h3>
            <ul className="space-y-2">
              {" "}
              {/* Vuelve a space-y-2 */}
              {product.features.map((feature, index) => (
                <li className="flex items-start text-base" key={index}>
                  {" "}
                  {/* Base para el texto */}
                  <span className="text-pink-500 mr-2">•</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity and Add to Cart: Tamaños intermedios */}
          <div className="space-y-4">
            {" "}
            {/* Vuelve a space-y-4 */}
            <div className="flex items-center gap-4">
              {" "}
              {/* Vuelve a gap-4 */}
              <span className="font-medium text-gray-700">Cantidad:</span>{" "}
              {/* Texto original */}
              <div className="flex items-center border border-gray-200 rounded-lg">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  {" "}
                  {/* h-9 w-9 es intermedio */}
                  <Minus className="h-4 w-4" /> {/* Ícono h-4 w-4 */}
                </Button>
                <span className="px-3 py-2 min-w-[3rem] text-center">1</span>{" "}
                {/* Padding y min-width intermedio */}
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-gray-500">
                {" "}
                {/* Texto de stock original */}
                {product.stock} disponibles
              </span>
            </div>
            {/* Botones principales: size="lg" es el original, h-11 es para lg */}
            <div className="flex gap-4">
              {" "}
              {/* Vuelve a gap-4 */}
              <Button
                size="lg" // Vuelve a size="lg"
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white h-11" // h-11 es el default para lg
                onClick={addToCart}
              >
                <ShoppingBag className="h-5 w-5 mr-2" /> {/* Ícono original */}
                Añadir al carrito
              </Button>
              <Button
                variant="outline"
                size="lg" // Vuelve a size="lg"
                className={`border-pink-200 hover:bg-pink-50 bg-transparent transition-colors h-11 ${
                  // h-11 para lg
                  isFavorite(product.id)
                    ? "text-pink-600 bg-pink-50"
                    : "text-pink-600"
                }`}
                onClick={handleFavoriteToggle}
              >
                <Heart
                  className={`h-5 w-5 ${
                    // Ícono original
                    isFavorite(product.id) ? "fill-current" : ""
                  }`}
                />
              </Button>
              <Button
                variant="outline"
                size="lg" // Vuelve a size="lg"
                className="border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent h-11" // h-11 para lg
              >
                <Share2 className="h-5 w-5" /> {/* Ícono original */}
              </Button>
            </div>
          </div>

          {/* Shipping Info: Padding y espaciado a valores intermedios */}
          <div className="bg-white/80 rounded-lg p-4 space-y-3">
            {" "}
            {/* p-4 y space-y-3 son buenos valores */}
            <div className="flex items-center gap-3">
              {" "}
              {/* gap-3 */}
              <Truck className="h-5 w-5 text-green-600" />{" "}
              {/* Ícono original */}
              <span className="text-sm text-gray-600">
                {" "}
                {/* Texto original */}
                Envío gratis en pedidos superiores a €30
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-600">Compra 100% segura</span>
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

      {/* Related Products: Título y espaciado a valores intermedios */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            {" "}
            {/* Título original */}
            Productos relacionados
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {" "}
            {/* gap-6 es un buen balance */}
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
                      height={200} // Altura de imagen original
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {relatedProduct.badge && (
                      <Badge
                        className={`absolute top-3 left-3 ${
                          // Posición y tamaño original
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
                    {" "}
                    {/* Padding original */}
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {" "}
                      {/* Texto original */}
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />{" "}
                        {/* Ícono más pequeño, como en la versión "pequeña" */}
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
  );
}
