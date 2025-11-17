"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched: boolean;
}) {
  const [startFadeOut, setStartFadeOut] = useState(false);
  useEffect(() => {
    if (productsAreFetched) {
      const timer = setTimeout(() => {
        setStartFadeOut(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [productsAreFetched]);
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-white via-gray-100 to-white z-50">
      <div className="rounded-full p-4 shadow-[0_0_40px_rgba(0,0,0,0.05)]">
        <Image
          src="/images/logo.jpg"
          alt="Logo"
          width={150}
          height={150}
          className={`w-36 h-36 ${
            startFadeOut ? "animate-fadeOut" : "animate-fadeInAndBreathe"
          }`}
        />
      </div>
    </div>
  );
}
