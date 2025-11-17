"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({ isLoading }: { isLoading: boolean }) {
  const [phase, setPhase] = useState<"fall" | "breathing" | "fadeOut">("fall");

  // Inicia breathing o fadeOut después de fallBounce (1s)
  useEffect(() => {
    if (phase === "fall") {
      const timer = setTimeout(() => {
        if (isLoading) {
          setPhase("breathing");
        } else {
          setPhase("fadeOut");
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [phase, isLoading]);

  // Si está en breathing y termina la carga, pasa a fadeOut
  useEffect(() => {
    if (phase === "breathing" && !isLoading) {
      const timer = setTimeout(() => setPhase("fadeOut"), 2000); // breathing dura 2s
      return () => clearTimeout(timer);
    }
  }, [phase, isLoading]);

  const animationClass =
    phase === "fall"
      ? "animate-fallBounce"
      : phase === "breathing"
      ? "animate-breathing"
      : "animate-fadeOut";

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36 ${animationClass}`}
      />
    </div>
  );
}
