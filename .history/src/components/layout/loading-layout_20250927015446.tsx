"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched?: boolean;
}) {
  const [startBreathing, setStartBreathing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartBreathing(true);
    }, 1000); // duración de fallBounce en ms

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36 animate-fallBounce ${
          startBreathing ? "animate-breathing" : ""
        }`}
      />
    </div>
  );
}
