"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

import { CartProvider } from "@/src/contexts/cart-context";
import { FavoritesProvider } from "@/src/contexts/favorites-context";
import { ToastProvider } from "@/src/contexts/toast-context";
import { AuthProvider } from "@/src/contexts/auth-context";
import { ToastContainer } from "@/src/components/toast-container";
import { AnimationProvider } from "../contexts/animation-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <FavoritesProvider>
          <CartProvider>
            <AuthProvider>
              <AnimationProvider>{children}</AnimationProvider>
              <ToastContainer />
            </AuthProvider>
          </CartProvider>
        </FavoritesProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}
