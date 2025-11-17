"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// La duración de la animación fadeOut es 1 segundo (1000ms)
const FADE_OUT_DURATION = 1000;

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched: boolean;
}) {
  const [startFadeOut, setStartFadeOut] = useState(false);
  const [isMounted, setIsMounted] = useState(true); // Nuevo estado para desmontar

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;

    if (productsAreFetched) {
      // 1. Los productos están cargados. Iniciamos el estado de 'fadeOut' INMEDIATAMENTE.
      // El cambio de clase de CSS (de fallAndBreathe a fadeOut) ocurre ahora.
      setStartFadeOut(true);

      // 2. Programamos la eliminación del componente del DOM
      // Esto sucede DESPUÉS de que la animación 'fadeOut' termine (1 segundo).
      timer = setTimeout(() => {
        setIsMounted(false);
      }, FADE_OUT_DURATION);
    }

    // Limpieza: Cancela el temporizador
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [productsAreFetched]);

  // Si no debe estar montado, no renderiza nada.
  if (!isMounted) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-white z-50 ${
        startFadeOut ? "pointer-events-none" : "" // Evita que bloquee la página durante el desvanecimiento
      }`}
    >
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36 ${
          startFadeOut
            ? "animate-fadeOut" // Se aplica INMEDIATAMENTE al cargar datos
            : "animate-fallAndBreathe" // Se aplica al inicio
        }`}
      />
    </div>
  );
}
