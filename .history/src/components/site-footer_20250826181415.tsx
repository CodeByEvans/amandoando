import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Heart, Star } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-white border-t border-pink-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Image
              src="/images/logo.jpg"
              alt="Amando Logo"
              width={120}
              height={60}
              className="h-10 w-auto"
            />
            <p className="text-gray-600 text-sm">
              Papelería cristiana que inspira tu fe y creatividad cada día.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/cuadernos" className="hover:text-pink-600">
                  Cuadernos
                </Link>
              </li>
              <li>
                <Link href="/marcapaginas" className="hover:text-pink-600">
                  Marcapáginas
                </Link>
              </li>
              <li>
                <Link href="/pegatinas" className="hover:text-pink-600">
                  Pegatinas
                </Link>
              </li>
              <li>
                <Link href="/regalos" className="hover:text-pink-600">
                  Regalos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Ayuda</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/contacto" className="hover:text-pink-600">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/envios" className="hover:text-pink-600">
                  Envíos
                </Link>
              </li>
              <li>
                <Link href="/devoluciones" className="hover:text-pink-600">
                  Devoluciones
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-pink-600">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-pink-600"
              >
                <Heart className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-pink-600"
              >
                <Star className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-pink-100 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>
            &copy; 2024 Amando. Todos los derechos reservados. Hecho con 💕 para
            inspirar tu fe.
          </p>
        </div>
      </div>
    </footer>
  );
}
