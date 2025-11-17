"use client";

import { useCart } from "@/src/contexts/cart-context";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import {
  Plus,
  Minus,
  X,
  ShoppingBag,
  ArrowLeft,
  MessageCircle,
  FileText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/src/components/site-header";
import { SiteFooter } from "@/src/components/site-footer";

export default function CartPage() {
  const { state, dispatch } = useCart();

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const generateWhatsAppMessage = () => {
    const phoneNumber = "34123456789"; // Replace with actual WhatsApp business number
    let message = "¡Hola! Me gustaría hacer el siguiente pedido:\n\n";

    state.items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Cantidad: ${item.quantity}\n`;
      message += `   Precio unitario: €${item.price.toFixed(2)}\n`;
      message += `   Subtotal: €${(item.price * item.quantity).toFixed(2)}\n\n`;
    });

    const shipping = state.total >= 30 ? 0 : 4.99;
    const total = state.total + shipping;

    message += `Subtotal: €${state.total.toFixed(2)}\n`;
    message += `Envío: ${
      shipping === 0 ? "Gratis" : `€${shipping.toFixed(2)}`
    }\n`;
    message += `TOTAL: €${total.toFixed(2)}\n\n`;
    message += "¡Gracias! 🙏✨";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  const generatePDF = () => {
    let content = "PEDIDO - AMANDOANDO\n\n";
    content += "Productos solicitados:\n\n";

    state.items.forEach((item, index) => {
      content += `${index + 1}. ${item.name}\n`;
      content += `   Cantidad: ${item.quantity}\n`;
      content += `   Precio unitario: €${item.price.toFixed(2)}\n`;
      content += `   Subtotal: €${(item.price * item.quantity).toFixed(2)}\n\n`;
    });

    const shipping = state.total >= 30 ? 0 : 4.99;
    const total = state.total + shipping;

    content += `Subtotal: €${state.total.toFixed(2)}\n`;
    content += `Envío: ${
      shipping === 0 ? "Gratis" : `€${shipping.toFixed(2)}`
    }\n`;
    content += `TOTAL: €${total.toFixed(2)}\n\n`;
    content += `Fecha: ${new Date().toLocaleDateString()}\n`;
    content += "¡Gracias por tu pedido! 🙏✨";

    // Create and download text file (basic PDF alternative)
    const blob = new Blob([content], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pedido-amandoando-${
      new Date().toISOString().split("T")[0]
    }.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            asChild
            className="text-gray-600 hover:text-pink-600"
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Seguir comprando
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-800">
                Tu carrito ({state.itemCount} productos)
              </h1>
              {state.items.length > 0 && (
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                >
                  Vaciar carrito
                </Button>
              )}
            </div>

            {state.items.length === 0 ? (
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardContent className="p-12 text-center">
                  <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    Tu carrito está vacío
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Parece que aún no has añadido nada a tu carrito
                  </p>
                  <Button
                    asChild
                    className="bg-pink-500 hover:bg-pink-600 text-white"
                  >
                    <Link href="/">Explorar productos</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {state.items.map((item) => (
                  <Card
                    key={item.id}
                    className="bg-white/80 backdrop-blur-sm border-0"
                  >
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-800 mb-1">
                                {item.name}
                              </h3>
                              <p className="text-sm text-gray-500">
                                {item.category}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
                              onClick={() => removeItem(item.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            <div className="text-right">
                              <p className="text-sm text-gray-500">
                                €{item.price.toFixed(2)} c/u
                              </p>
                              <p className="text-lg font-bold text-gray-800">
                                €{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {state.items.length > 0 && (
            <div className="lg:col-span-1">
              <Card className="bg-white/80 backdrop-blur-sm border-0 sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Resumen del pedido
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Subtotal ({state.itemCount} productos)
                      </span>
                      <span className="font-medium">
                        €{state.total.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Envío</span>
                      <span className="font-medium text-green-600">
                        {state.total >= 30 ? "Gratis" : "€4.99"}
                      </span>
                    </div>
                    <div className="border-t border-pink-100 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold text-gray-800">
                          Total
                        </span>
                        <span className="text-2xl font-bold text-pink-600">
                          €
                          {(
                            state.total + (state.total >= 30 ? 0 : 4.99)
                          ).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {state.total < 30 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-800">
                        Añade €{(30 - state.total).toFixed(2)} más para envío
                        gratuito
                      </p>
                    </div>
                  )}

                  <div className="space-y-3">
                    <Button
                      onClick={generateWhatsAppMessage}
                      className="w-full bg-green-500 hover:bg-green-600 text-white"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Enviar pedido por WhatsApp
                    </Button>
                    <Button
                      onClick={generatePDF}
                      variant="outline"
                      className="w-full border-pink-200 text-pink-600 hover:bg-pink-50 bg-transparent"
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Descargar pedido (PDF)
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-gray-200 text-gray-600 hover:bg-gray-50 bg-transparent"
                    >
                      <Link href="/">Seguir comprando</Link>
                    </Button>
                  </div>

                  <div className="mt-4 p-3 bg-pink-50 border border-pink-200 rounded-lg">
                    <p className="text-xs text-pink-800 text-center">
                      📱 Envía tu pedido por WhatsApp y te contactaremos para
                      confirmar los detalles y coordinar la entrega
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
