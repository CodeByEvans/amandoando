"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

interface FavoriteItem {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  slug?: string
}

interface FavoritesState {
  items: FavoriteItem[]
}

type FavoritesAction =
  | { type: "ADD_FAVORITE"; payload: FavoriteItem }
  | { type: "REMOVE_FAVORITE"; payload: string }
  | { type: "CLEAR_FAVORITES" }
  | { type: "LOAD_FAVORITES"; payload: FavoriteItem[] }

const FavoritesContext = createContext<{
  state: FavoritesState
  dispatch: React.Dispatch<FavoritesAction>
  isFavorite: (id: string) => boolean
  toggleFavorite: (item: FavoriteItem) => void
} | null>(null)

function favoritesReducer(state: FavoritesState, action: FavoritesAction): FavoritesState {
  switch (action.type) {
    case "ADD_FAVORITE":
      return {
        ...state,
        items: [...state.items, action.payload],
      }
    case "REMOVE_FAVORITE":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      }
    case "CLEAR_FAVORITES":
      return {
        ...state,
        items: [],
      }
    case "LOAD_FAVORITES":
      return {
        ...state,
        items: action.payload,
      }
    default:
      return state
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(favoritesReducer, { items: [] })

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites")
    if (savedFavorites) {
      try {
        const favorites = JSON.parse(savedFavorites)
        dispatch({ type: "LOAD_FAVORITES", payload: favorites })
      } catch (error) {
        console.error("Error loading favorites from localStorage:", error)
      }
    }
  }, [])

  // Save favorites to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(state.items))
  }, [state.items])

  const isFavorite = (id: string) => {
    return state.items.some((item) => item.id === id)
  }

  const toggleFavorite = (item: FavoriteItem) => {
    if (isFavorite(item.id)) {
      dispatch({ type: "REMOVE_FAVORITE", payload: item.id })
    } else {
      dispatch({ type: "ADD_FAVORITE", payload: item })
    }
  }

  return (
    <FavoritesContext.Provider value={{ state, dispatch, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
