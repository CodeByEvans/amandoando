"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({ isLoading }: { isLoading: boolean }) {
  const [startBreathing, setStartBreathing] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartBreathing(true);
    }, 1000); // duración de fallBounce en ms

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      setFadeOut(true);
      setStartBreathing(false);
    }
  }, [isLoading]);

  return (
    <div className="flex items-center justify-center h-screen bg-white">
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
