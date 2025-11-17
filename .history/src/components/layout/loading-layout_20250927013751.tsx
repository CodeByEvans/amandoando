"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched: boolean;
}) {
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (productsAreFetched) {
      // Cuando los productos ya están listos, dejamos de animar
      setAnimate(false);
    }
  }, [productsAreFetched]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36 transition-transform duration-700 ${
          animate ? "animate-pulse" : "scale-100"
        }`}
      />
    </div>
  );
}
