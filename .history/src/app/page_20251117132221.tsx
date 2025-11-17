"use client";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/src/components/product-card";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";
import EmblaCarouselCollections from "../components/HomePage/EmblaCarousel-Collections/EmblaCarouselCollections";
import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import { FaAppStore } from "react-icons/fa";
import { BiLogoPlayStore } from "react-icons/bi";

import { useMemo } from "react";

export default function HomePage() {
  const { data: categories } = useCategories();
  const { data: productResponse } = useProducts();

  const products = productResponse?.products || [];
  const featuredProducts = products.filter((product) => product.isFeatured);
  const categoriesToShow = categories?.filter(
    (category) => category.type === "category"
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="relative overflow-hidden bg-white py-10 pb-14"
      >
        <div className="w-3/4 m-auto">
          <Image
            src="/images/banner.png"
            alt="Consigue tu diario de oración"
            width={960}
            height={600}
            className="w-full h-full object-contain"
            priority
          />
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="py-16 bg-white"
      >
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8 px-4">
            <div className="w-full flex items-center justify-between">
              <h2 className="text-3xl font-semibold text-black">
                ¡Echa un vistazo a lo más top!
              </h2>
              <Link
                href="/productos"
                className="relative inline-block text-black font-medium transition-colors hover:text-black after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-black after:transition-all after:duration-500 hover:after:w-full"
              >
                Ver todos los productos
              </Link>
            </div>
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Categories Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.4 }}
        className="py-16 bg-white"
      >
        <EmblaCarouselCollections
          categories={categoriesToShow || []}
          options={{ loop: true, align: "start" }}
        />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.5 }}
        className="py-16 bg-white"
      >
        <div className="container mx-auto px-4 bg-[#f8e083] py-12 rounded-3xl shadow-lg border border-pink-100 w-3/4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-3/4 m-auto">
            {/* Sección izquierda: Descuento */}
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                ¡Aprovecha el descuento!
              </h2>
              <h2 className="text-6xl font-extrabold mb-4">15% Dto.</h2>
              <p className="text-gray-700 text-lg mb-6">
                En tu primera compra a través de la app.
              </p>
            </div>

            {/* Sección derecha: QR + CTA */}
            <div className="md:w-1/2 flex flex-col items-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
                ¡Escanea el código y descarga la APP!
              </h2>
              <div className="bg-white p-4 rounded-xl shadow-md mb-4">
                {/* Aquí va tu componente QR */}
                <QRCode value="https://tusitio.com/app" size={128} />
              </div>
              <div className="flex gap-4">
                <FaAppStore size={20} />
                <BiLogoPlayStore size={20} />
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
