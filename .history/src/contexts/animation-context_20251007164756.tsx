"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useIsFetching } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

type AnimationContextType = {
  animationDone: boolean;
};

const AnimationContext = createContext<AnimationContextType>({
  animationDone: false,
});

export const useAnimation = () => useContext(AnimationContext);

export const AnimationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [animationDone, setAnimationDone] = useState(false);
  const isFetching = useIsFetching();
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = animationDone ? "auto" : "hidden";
  }, [animationDone]);

  useEffect(() => {
    if (pathname === "/") {
      setAnimationDone(false); // reinicia animación
    }
  }, [pathname]);

  useEffect(() => {
    if (isFetching === 0 && !animationDone) {
      const timeout = setTimeout(() => {
        setAnimationDone(true);
      }, 2000); // espera a que termine la animación de salida
      return () => clearTimeout(timeout);
    }
  }, [isFetching, animationDone]);

  return (
    <AnimationContext.Provider value={{ animationDone }}>
      {children}
    </AnimationContext.Provider>
  );
};
