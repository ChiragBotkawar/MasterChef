"use client";

import { create } from "zustand";
import type { RecipeFilters, RecipeSuggestion } from "@/lib/validation";

type KitchenState = {
  ingredients: string[];
  filters: RecipeFilters;
  recipes: RecipeSuggestion[];
  favorites: string[];
  recent: RecipeSuggestion[];
  addIngredient: (ingredient: string) => void;
  removeIngredient: (ingredient: string) => void;
  setRecipes: (recipes: RecipeSuggestion[]) => void;
  setFilters: (filters: Partial<RecipeFilters>) => void;
  toggleFavorite: (slug: string) => void;
  viewRecipe: (recipe: RecipeSuggestion) => void;
};

export const useKitchenStore = create<KitchenState>((set) => ({
  ingredients: ["tomato", "onion", "garlic"],
  filters: { dietType: "ANY", maxTime: 45, difficulty: "ANY", cuisine: "Any", goal: "balanced" },
  recipes: [],
  favorites: [],
  recent: [],
  addIngredient: (ingredient) =>
    set((state) => {
      const clean = ingredient.trim().toLowerCase();
      if (!clean || state.ingredients.includes(clean)) return state;
      return { ingredients: [...state.ingredients, clean] };
    }),
  removeIngredient: (ingredient) => set((state) => ({ ingredients: state.ingredients.filter((item) => item !== ingredient) })),
  setRecipes: (recipes) => set({ recipes }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  toggleFavorite: (slug) =>
    set((state) => ({ favorites: state.favorites.includes(slug) ? state.favorites.filter((item) => item !== slug) : [...state.favorites, slug] })),
  viewRecipe: (recipe) => set((state) => ({ recent: [recipe, ...state.recent.filter((item) => item.slug !== recipe.slug)].slice(0, 6) }))
}));
