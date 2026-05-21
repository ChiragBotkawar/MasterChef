import type { RecipeSuggestion } from "@/lib/validation";

export const ingredientCatalog = [
  "tomato",
  "onion",
  "garlic",
  "ginger",
  "rice",
  "paneer",
  "chicken",
  "egg",
  "spinach",
  "potato",
  "mushroom",
  "bell pepper",
  "pasta",
  "cheese",
  "yogurt",
  "lentils",
  "chickpeas",
  "lemon",
  "coriander",
  "coconut milk",
  "soy sauce",
  "oats",
  "broccoli",
  "tofu"
];

export const featuredRecipes: RecipeSuggestion[] = [
  {
    title: "Smoky Tomato Paneer Skillet",
    slug: "smoky-tomato-paneer-skillet",
    summary: "A glossy one-pan paneer dinner with charred tomato, cumin, ginger, and a lemon-coriander finish.",
    cuisine: "Indian",
    dietType: "VEG",
    difficulty: "EASY",
    cookTimeMinutes: 24,
    prepTimeMinutes: 10,
    calories: 430,
    proteinGrams: 24,
    carbsGrams: 28,
    fatGrams: 25,
    servings: 2,
    matchPercent: 92,
    tasteScore: 96,
    missingIngredients: ["cumin", "cream"],
    optionalMissingIngredients: ["kasuri methi"],
    ingredients: ["paneer", "tomato", "onion", "garlic", "ginger", "lemon", "coriander"],
    instructions: [
      "Sear paneer cubes until golden on two sides and reserve.",
      "Cook onion, garlic, and ginger until aromatic, then add chopped tomato and spices.",
      "Simmer until glossy, fold paneer back in, and finish with lemon and coriander."
    ],
    chefTips: ["Char the tomatoes for deeper sweetness.", "Add yogurt off heat for a lighter creamy finish."]
  },
  {
    title: "High-Protein Lemon Chicken Rice",
    slug: "high-protein-lemon-chicken-rice",
    summary: "Fast skillet chicken over fragrant rice with garlic, lemon, herbs, and a bright pan sauce.",
    cuisine: "Mediterranean",
    dietType: "NON_VEG",
    difficulty: "MEDIUM",
    cookTimeMinutes: 32,
    prepTimeMinutes: 12,
    calories: 560,
    proteinGrams: 43,
    carbsGrams: 58,
    fatGrams: 17,
    servings: 3,
    matchPercent: 88,
    tasteScore: 91,
    missingIngredients: ["stock"],
    optionalMissingIngredients: ["parsley"],
    ingredients: ["chicken", "rice", "garlic", "lemon", "yogurt"],
    instructions: [
      "Marinate chicken with yogurt, lemon, garlic, salt, and pepper.",
      "Sear chicken, toast rice in the pan drippings, then simmer with stock or water.",
      "Slice chicken over rice and spoon over the reduced lemon pan sauce."
    ],
    chefTips: ["Rest chicken for five minutes before slicing.", "Use leftover rice for a 15-minute version."]
  },
  {
    title: "Crispy Mushroom Chili Noodles",
    slug: "crispy-mushroom-chili-noodles",
    summary: "Restaurant-style noodles with crisp mushrooms, bell pepper, soy, garlic, and a controlled chili kick.",
    cuisine: "Chinese",
    dietType: "VEG",
    difficulty: "EASY",
    cookTimeMinutes: 18,
    prepTimeMinutes: 12,
    calories: 510,
    proteinGrams: 18,
    carbsGrams: 72,
    fatGrams: 18,
    servings: 2,
    matchPercent: 84,
    tasteScore: 93,
    missingIngredients: ["noodles"],
    optionalMissingIngredients: ["sesame oil"],
    ingredients: ["mushroom", "bell pepper", "garlic", "soy sauce", "onion"],
    instructions: [
      "Cook noodles just shy of tender and rinse briefly.",
      "Sear mushrooms hard so they brown instead of steaming.",
      "Toss noodles with vegetables, soy, chili, and a splash of starchy water."
    ],
    chefTips: ["Keep the pan hot and avoid crowding mushrooms.", "Balance heat with a squeeze of lemon."]
  }
];

export function rankRecipes(ingredients: string[]) {
  const normalized = ingredients.map((item) => item.toLowerCase());
  return featuredRecipes
    .map((recipe) => {
      const hits = recipe.ingredients.filter((item) => normalized.includes(item.toLowerCase())).length;
      const matchPercent = Math.min(98, Math.round((hits / recipe.ingredients.length) * 100) + 18);
      return { ...recipe, matchPercent: Number.isFinite(matchPercent) ? matchPercent : recipe.matchPercent };
    })
    .sort((a, b) => b.matchPercent - a.matchPercent);
}
