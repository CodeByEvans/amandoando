"use client";
import Image from "next/image";
import { useAnimation as useAppAnimation } from "@/src/contexts/animation-context";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FullPageLoader() {
  const { animationDone } = useAppAnimation();
  const [startFadeOut, setStartFadeOut] = useState(false);
  const [startSpinner, setStartSpinner] = useState(false);
  const [startClosing, setStartClosing] = useState(false);
  const [startFadeIn, setStartFadeIn] = useState(true);
  const closingRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = startFadeOut ? "auto" : "hidden";
  }, [startFadeOut]);

  useEffect(() => {
    if (!animationDone) {
      const timer = setTimeout(() => {
        setStartFadeOut(false);
        setStartSpinner(false);
        setStartClosing(false);
        closingRef.current = false;
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [animationDone]);

  useEffect(() => {
    const t = setTimeout(() => setStartSpinner(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (animationDone) {
      // parar la animación infinita del spinner y comenzar el cierre tras un pequeño buffer
      setStartSpinner(false);
      const t = setTimeout(() => {
        closingRef.current = true;
        setStartClosing(true);
      }, 120);
      return () => clearTimeout(t);
    }
  }, [animationDone]);

  // Se llama cuando las animaciones del círculo completan.
  // Solo disparamos el fade-out si realmente estamos en el estado de cierre.
  function handleCircleAnimationComplete() {
    if (closingRef.current) {
      // Al completarse la animación de cierre, arrancamos el exit (fade-out) del overlay
      setStartFadeOut(true);
    }
  }

  // Definición de la animación del círculo sin usar variants
  const circleAnimate = {
    rotate: startSpinner ? [0, 360] : startClosing ? 0 : 0,
    borderTopColor: startClosing
      ? "#f1afc0"
      : startSpinner
        ? "rgba(0,0,0,0)"
        : "#f1afc0",
    opacity: startSpinner ? 1 : startClosing ? 1 : 0,
    scale: startSpinner ? 1 : startClosing ? 1 : 0.86,
  };

  const circleTransition = startSpinner
    ? {
        rotate: { repeat: Infinity, duration: 1, ease: "linear" },
        opacity: { duration: 0.6, ease: "easeOut" },
        scale: { duration: 0.6, ease: "easeOut" },
      }
    : startClosing
      ? {
          rotate: { duration: 3.2, ease: "easeInOut" }, // cierre lento; ajustar aquí
          borderTopColor: { duration: 2.6, ease: "easeInOut" }, // transición de color lenta
          opacity: { duration: 0.3, ease: "easeInOut" },
        }
      : { duration: 0.4 };

  return (
    <AnimatePresence>
      {!startFadeOut && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-white via-gray-100 to-white"
        >
          <div className="relative w-36 h-36">
            <motion.div
              initial={false}
              animate={circleAnimate}
              transition={circleTransition}
              onAnimationComplete={handleCircleAnimationComplete}
              style={{ boxSizing: "border-box" }}
              className="absolute inset-0 rounded-full border-4 border-[#f1afc0]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src="/images/logo.jpg"
                alt="Logo"
                width={100}
                height={100}
                className="rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
