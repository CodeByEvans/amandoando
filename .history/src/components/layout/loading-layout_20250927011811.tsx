"use client";

import Image from "next/image";
import { useState } from "react";

export default function LoadingLayout({ isLoading }: { isLoading: boolean }) {
  const [phase, setPhase] = useState<"fall" | "breathing" | "fadeOut">("fall");

  const handleFallEnd = () => {
    if (isLoading) {
      setPhase("breathing");
    } else {
      setPhase("fadeOut");
    }
  };

  const handleBreathingEnd = () => {
    if (!isLoading) {
      setPhase("fadeOut");
    }
  };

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
        onAnimationEnd={
          phase === "fall"
            ? handleFallEnd
            : phase === "breathing"
            ? handleBreathingEnd
            : undefined
        }
      />
    </div>
  );
}
