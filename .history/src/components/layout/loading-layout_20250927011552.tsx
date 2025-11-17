"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({ isLoading }: { isLoading: boolean }) {
  const [phase, setPhase] = useState<"fall" | "breathing" | "fadeOut">("fall");

  // Inicia breathing después de fallBounce (1s)
  useEffect(() => {
    if (phase === "fall") {
      const timer = setTimeout(() => setPhase("breathing"), 1000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Cuando isLoading sea true, iniciamos fadeOut **después de la animación de breathing**
  useEffect(() => {
    if (isLoading && phase === "breathing") {
      // breathing dura 2s, entonces esperamos 2s antes de fadeOut
      const timer = setTimeout(() => setPhase("fadeOut"), 2000);
      return () => clearTimeout(timer);
    }
  }, [isLoading, phase]);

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
