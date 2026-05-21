import OpenAI from "openai";
import { aiRecipeResponseSchema, type AiRecipeResponse, type RecipeFilters } from "@/lib/validation";
import { rankRecipes } from "@/lib/recipes/sample-data";
import { slugify } from "@/lib/utils";

export interface AiProvider {
  recommendRecipes(input: { ingredients: string[]; filters: RecipeFilters }): Promise<AiRecipeResponse>;
  detectIngredientsFromImage(input: { base64Image: string; mimeType: string }): Promise<{ ingredients: string[]; confidence: number }>;
  chat(input: { messages: { role: "user" | "assistant"; content: string }[] }): Promise<string>;
}

class LocalProvider implements AiProvider {
  async recommendRecipes({ ingredients }: { ingredients: string[]; filters: RecipeFilters }) {
    const ranked = rankRecipes(ingredients).map((recipe) => ({ ...recipe, slug: slugify(recipe.title) }));
    return {
      recipes: ranked,
      pantryInsights: [
        "You have a strong aromatic base. Onion, tomato, garlic, and ginger unlock several cuisines.",
        "Add one creamy element such as yogurt, paneer, coconut milk, or cheese to make the meal feel fuller."
      ],
      suggestedIngredients: ["cumin", "fresh herbs", "stock", "chili oil"]
    };
  }

  async detectIngredientsFromImage() {
    return { ingredients: ["tomato", "onion", "bell pepper", "cheese", "spinach"], confidence: 82 };
  }

  async chat({ messages }: { messages: { role: "user" | "assistant"; content: string }[] }) {
    const last = messages.at(-1)?.content ?? "";
    return `ChefMind suggests: ${last.includes("replace") ? "use yogurt, coconut milk, or blended cashews depending on the dish." : "balance salt, acid, fat, and heat; add lemon at the end for brightness."}`;
  }
}

class OpenAiProvider implements AiProvider {
  private client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  async recommendRecipes({ ingredients, filters }: { ingredients: string[]; filters: RecipeFilters }) {
    const completion = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are ChefMind AI. Return strict JSON with recipes, pantryInsights, suggestedIngredients. Recipes must include complete nutrition, steps, chef tips, matchPercent, tasteScore, missingIngredients, optionalMissingIngredients, and slug."
        },
        { role: "user", content: JSON.stringify({ ingredients, filters }) }
      ]
    });
    const raw = completion.choices[0]?.message.content ?? "{}";
    return aiRecipeResponseSchema.parse(JSON.parse(raw));
  }

  async detectIngredientsFromImage({ base64Image, mimeType }: { base64Image: string; mimeType: string }) {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Detect visible grocery ingredients. Return JSON: { ingredients: string[], confidence: number }." },
        {
          role: "user",
          content: [
            { type: "text", text: "List visible usable cooking ingredients." },
            { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64Image}` } }
          ]
        }
      ]
    });
    return JSON.parse(response.choices[0]?.message.content ?? "{\"ingredients\":[],\"confidence\":0}");
  }

  async chat({ messages }: { messages: { role: "user" | "assistant"; content: string }[] }) {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: "You are a concise expert cooking assistant." }, ...messages]
    });
    return response.choices[0]?.message.content ?? "I can help tune the recipe, swap ingredients, or fix cooking issues.";
  }
}

export function getAiProvider(): AiProvider {
  if (process.env.OPENAI_API_KEY && process.env.AI_PROVIDER !== "local") {
    return new OpenAiProvider();
  }
  return new LocalProvider();
}
