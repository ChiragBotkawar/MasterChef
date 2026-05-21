import { z } from "zod";

export const filtersSchema = z.object({
  dietType: z.enum(["ANY", "VEG", "NON_VEG", "VEGAN", "EGGETARIAN"]).default("ANY"),
  maxTime: z.number().min(10).max(120).default(45),
  difficulty: z.enum(["ANY", "EASY", "MEDIUM", "HARD"]).default("ANY"),
  cuisine: z.string().default("Any"),
  goal: z.enum(["balanced", "quick", "high-protein", "low-calorie", "spicy", "kids", "budget", "gym"]).default("balanced")
});

export const recipeRequestSchema = z.object({
  ingredients: z.array(z.string().trim().min(1).max(40)).min(1).max(30),
  filters: filtersSchema
});

export const recipeSuggestionSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  cuisine: z.string(),
  dietType: z.enum(["VEG", "NON_VEG", "VEGAN", "EGGETARIAN"]),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
  cookTimeMinutes: z.number(),
  prepTimeMinutes: z.number(),
  calories: z.number(),
  proteinGrams: z.number(),
  carbsGrams: z.number(),
  fatGrams: z.number(),
  servings: z.number(),
  matchPercent: z.number(),
  tasteScore: z.number(),
  missingIngredients: z.array(z.string()),
  optionalMissingIngredients: z.array(z.string()),
  ingredients: z.array(z.string()),
  instructions: z.array(z.string()),
  chefTips: z.array(z.string())
});

export const aiRecipeResponseSchema = z.object({
  recipes: z.array(recipeSuggestionSchema).min(1).max(6),
  pantryInsights: z.array(z.string()).default([]),
  suggestedIngredients: z.array(z.string()).default([])
});

export type RecipeFilters = z.infer<typeof filtersSchema>;
export type RecipeSuggestion = z.infer<typeof recipeSuggestionSchema>;
export type AiRecipeResponse = z.infer<typeof aiRecipeResponseSchema>;
