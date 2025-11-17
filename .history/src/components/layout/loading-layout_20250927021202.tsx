"use client";

import Image from "next/image";

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched: boolean;
}) {
  const productsAreFetchedS = true; // Simulación de que los productos ya se han cargado
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36  ${
          productsAreFetchedS ? "animate-fadeOut" : "animate-fallAndBreathe"
        }`}
      />
    </div>
  );
}
