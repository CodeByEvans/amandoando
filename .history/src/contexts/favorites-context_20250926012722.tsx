"use client";

import type React from "react";
import { createContext, useContext, useReducer, useEffect } from "react";
import { Product } from "../types/product";
import { useToast } from "./toast-context";

interface FavoritesState {
  items: Product[];
}

type FavoritesAction =
  | { type: "ADD_FAVORITE"; payload: Product }
  | { type: "REMOVE_FAVORITE"; payload: string }
  | { type: "CLEAR_FAVORITES" }
  | { type: "LOAD_FAVORITES"; payload: Product[] };

const FavoritesContext = createContext<{
  state: FavoritesState;
  dispatch: React.Dispatch<FavoritesAction>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (item: Product) => void;
} | null>(null);

function favoritesReducer(
  state: FavoritesState,
  action: FavoritesAction
): FavoritesState {
  switch (action.type) {
    case "ADD_FAVORITE":
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case "REMOVE_FAVORITE":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case "CLEAR_FAVORITES":
      return {
        ...state,
        items: [],
      };
    case "LOAD_FAVORITES":
      return {
        ...state,
        items: action.payload,
      };
    default:
      return state;
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(favoritesReducer, { items: [] });
  const { addToast } = useToast();

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      try {
        const favorites = JSON.parse(savedFavorites);
        dispatch({ type: "LOAD_FAVORITES", payload: favorites });
      } catch (error) {
        console.error("Error loading favorites from localStorage:", error);
      }
    }
  }, []);

  // Save favorites to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(state.items));
  }, [state.items]);

  const isFavorite = (id: string) => {
    return state.items.some((item) => item.id === id);
  };

  const toggleFavorite = (item: Product) => {
    if (isFavorite(item.id)) {
      dispatch({ type: "REMOVE_FAVORITE", payload: item.id });
      addToast(`${item.name} eliminado de favoritos`, "info");
    } else {
      dispatch({ type: "ADD_FAVORITE", payload: item });
      addToast(`${item.name} añadido a favoritos`, "success");
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ state, dispatch, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
