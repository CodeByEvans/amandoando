"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({ isLoading }: { isLoading: boolean }) {
  const [startBreathing, setStartBreathing] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  // Inicia la animación de breathing después de la caída
  useEffect(() => {
    const timer = setTimeout(() => {
      setStartBreathing(true);
    }, 1000); // duración de fallBounce

    return () => clearTimeout(timer);
  }, []);

  // Cuando isLoading cambia a false, iniciamos fadeOut
  useEffect(() => {
    if (!isLoading) {
      setFadeOut(true);
      setStartBreathing(false); // opcional: dejar de respirar mientras desaparece
    }
  }, [isLoading]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`
          w-36 h-36
          animate-fallBounce
          ${startBreathing ? "animate-breathing" : ""}
          ${fadeOut ? "animate-fadeOut" : ""}
        `}
      />
    </div>
  );
}
