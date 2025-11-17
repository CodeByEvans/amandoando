"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Heart, Star } from "lucide-react";
import { useCategories } from "../hooks/useCategories";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

export function SiteFooter() {
  const { data: categories } = useCategories();
  const categoriesToShow = categories?.filter(
    (category) => category.type === "category"
  );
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
              {categoriesToShow?.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/colecciones/${category.slug}`}
                    className="hover:text-pink-600"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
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
              <Link
                href="https://www.tiktok.com/@amandoando.es"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-pink-600"
                >
                  <FaTiktok className="h-5 w-5" />
                </Button>
              </Link>

              <Link
                href="https://www.instagram.com/amandoando.es/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-pink-600"
                >
                  <FaInstagram className="h-5 w-5" />
                </Button>
              </Link>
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
