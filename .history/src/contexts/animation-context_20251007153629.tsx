import { useIsFetching } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";

type AnimationContentType = {
  animationDone: boolean;
};

const AnimationContext = createContext<AnimationContentType>({
  animationDone: false,
});

export const useAnimation = () => useContext(AnimationContext);

export const AnimationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [animationDone, setAnimationDone] = useState(false);
  const isFetching = useIsFetching(); // número de queries activas

  useEffect(() => {
    if (isFetching === 0 && !animationDone) {
      const timeout = setTimeout(() => {
        setAnimationDone(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [isFetching, animationDone]);
  return (
    <AnimationContext.Provider value={{ animationDone }}>
      {children}
    </AnimationContext.Provider>
  );
};
