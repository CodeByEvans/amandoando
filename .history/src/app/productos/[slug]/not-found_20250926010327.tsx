import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { SiteHeader } from "@/src/components/site-header";
import { SiteFooter } from "@/src/components/site-footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />

      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <h1 className="text-6xl font-bold text-pink-500 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Producto no encontrado
          </h2>
          <p className="text-gray-600 mb-8">
            Lo sentimos, el producto que buscas no existe o ha sido movido.
          </p>
          <Button asChild className="bg-pink-500 hover:bg-pink-600 text-white">
            <Link href="/">Volver al inicio</Link>
          </Button>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
