"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { Camera, ChefHat, Heart, Loader2, MessageCircle, Mic, Plus, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ingredientCatalog } from "@/lib/recipes/sample-data";
import type { AiRecipeResponse, RecipeSuggestion } from "@/lib/validation";
import { useKitchenStore } from "@/stores/kitchen-store";

export function KitchenWorkbench() {
  const [query, setQuery] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(true);
  const [isPending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const { ingredients, filters, recipes, favorites, addIngredient, removeIngredient, setRecipes, setFilters, toggleFavorite } = useKitchenStore();

  const suggestions = useMemo(
    () => ingredientCatalog.filter((item) => item.includes(query.toLowerCase()) && !ingredients.includes(item)).slice(0, 6),
    [ingredients, query]
  );

  async function generateRecipes() {
    startTransition(async () => {
      const response = await fetch("/api/recipes/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients, filters })
      });
      if (!response.ok) {
        toast.error("ChefMind could not generate recipes right now.");
        return;
      }
      const data = (await response.json()) as AiRecipeResponse;
      setRecipes(data.recipes);
      toast.success(`Found ${data.recipes.length} high-fit recipes`);
    });
  }

  function addCurrent() {
    addIngredient(query);
    setQuery("");
  }

  function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice input is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      spoken.split(/,| and /i).forEach(addIngredient);
      toast.success("Voice ingredients added");
    };
    recognition.start();
  }

  async function scanImage(file: File) {
    const form = new FormData();
    form.set("image", file);
    const response = await fetch("/api/ingredients/detect", { method: "POST", body: form });
    if (!response.ok) {
      toast.error("Could not scan that image.");
      return;
    }
    const data = (await response.json()) as { ingredients: string[]; confidence: number };
    data.ingredients.forEach(addIngredient);
    toast.success(`Detected ${data.ingredients.length} ingredients (${data.confidence}% confidence)`);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[320px_1fr_340px]">
      <Card className="h-fit p-5 lg:sticky lg:top-24">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <Badge>Pantry</Badge>
            <h1 className="mt-3 text-2xl font-black">What can I make?</h1>
          </div>
          <ChefHat className="h-6 w-6 text-primary" />
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addCurrent()} placeholder="Add tomato, rice, paneer..." className="pl-9 pr-12" />
          <Button aria-label="Add ingredient" size="icon" className="absolute right-1 top-1 h-9 w-9" onClick={addCurrent}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {query && suggestions.length > 0 ? (
          <div className="mt-2 rounded-xl border bg-card p-2">
            {suggestions.map((item) => (
              <button key={item} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted" onClick={() => { addIngredient(item); setQuery(""); }}>
                {item}
              </button>
            ))}
          </div>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <button key={ingredient} className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground" onClick={() => removeIngredient(ingredient)}>
              {ingredient}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={startVoice}>
            <Mic className="h-4 w-4" />
            Voice
          </Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            <Camera className="h-4 w-4" />
            Scan
          </Button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(event) => event.target.files?.[0] && scanImage(event.target.files[0])} />
        </div>
        <Button className="mt-5 w-full" size="lg" onClick={generateRecipes} disabled={isPending || ingredients.length === 0}>
          {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
          Generate recipes
        </Button>
      </Card>

      <section className="space-y-5">
        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2 font-bold">
            <SlidersHorizontal className="h-5 w-5 text-primary" />
            Smart filters
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            <select className="h-11 rounded-lg border bg-background px-3 text-sm" value={filters.dietType} onChange={(event) => setFilters({ dietType: event.target.value as typeof filters.dietType })}>
              {["ANY", "VEG", "NON_VEG", "VEGAN", "EGGETARIAN"].map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="h-11 rounded-lg border bg-background px-3 text-sm" value={filters.goal} onChange={(event) => setFilters({ goal: event.target.value as typeof filters.goal })}>
              {["balanced", "quick", "high-protein", "low-calorie", "spicy", "kids", "budget", "gym"].map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="h-11 rounded-lg border bg-background px-3 text-sm" value={filters.difficulty} onChange={(event) => setFilters({ difficulty: event.target.value as typeof filters.difficulty })}>
              {["ANY", "EASY", "MEDIUM", "HARD"].map((item) => <option key={item}>{item}</option>)}
            </select>
            <Input type="number" min={10} max={120} value={filters.maxTime} onChange={(event) => setFilters({ maxTime: Number(event.target.value) })} aria-label="Maximum cooking time" />
          </div>
        </Card>

        <div className="grid gap-5 xl:grid-cols-2">
          {(recipes.length ? recipes : []).map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} favorite={favorites.includes(recipe.slug)} onFavorite={() => toggleFavorite(recipe.slug)} />
          ))}
          {!recipes.length ? (
            <Card className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
              <Sparkles className="mb-5 h-10 w-10 text-primary" />
              <h2 className="text-2xl font-black">Your recommendations will appear here.</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Add ingredients, scan your fridge, or speak your pantry list. ChefMind will rank dishes you can make now and with one or two extra ingredients.</p>
            </Card>
          ) : null}
        </div>
      </section>

      {assistantOpen ? <ChefAssistant onClose={() => setAssistantOpen(false)} /> : (
        <Button className="fixed bottom-5 right-5 z-40" onClick={() => setAssistantOpen(true)}>
          <MessageCircle className="h-4 w-4" />
          Chef chat
        </Button>
      )}
    </div>
  );
}

function RecipeCard({ recipe, favorite, onFavorite }: { recipe: RecipeSuggestion; favorite: boolean; onFavorite: () => void }) {
  return (
    <Card className="overflow-hidden">
      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge>{recipe.matchPercent}% match</Badge>
            <h2 className="mt-3 text-2xl font-black">{recipe.title}</h2>
          </div>
          <Button size="icon" variant={favorite ? "default" : "outline"} onClick={onFavorite} aria-label="Save recipe">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{recipe.summary}</p>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <Metric label="Taste" value={`${recipe.tasteScore}/100`} />
          <Metric label="Time" value={`${recipe.cookTimeMinutes}m`} />
          <Metric label="Protein" value={`${recipe.proteinGrams}g`} />
        </div>
        <div>
          <div className="mb-2 flex justify-between text-xs font-semibold text-muted-foreground">
            <span>Ingredient fit</span>
            <span>{recipe.matchPercent}%</span>
          </div>
          <Progress value={recipe.matchPercent} />
        </div>
        <div className="flex flex-wrap gap-2">
          {recipe.missingIngredients.map((item) => <Badge key={item} className="border-primary/25 bg-primary/10 text-primary">Need {item}</Badge>)}
          {recipe.optionalMissingIngredients.map((item) => <Badge key={item}>Optional {item}</Badge>)}
        </div>
        <Button asChild className="w-full">
          <Link href={`/recipes/${recipe.slug}`}>Cook this recipe</Link>
        </Button>
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-black">{value}</div>
    </div>
  );
}

function ChefAssistant({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState([
    { role: "assistant" as const, content: "Ask me for substitutions, spice tuning, timing, or how to rescue a dish." }
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const next = [...messages, { role: "user" as const, content: input }];
    setMessages(next);
    setInput("");
    setPending(true);
    const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.filter((m) => m.role !== "assistant" || m.content) }) });
    const data = await response.json();
    setMessages([...next, { role: "assistant", content: data.answer ?? "Try balancing with salt, acid, fat, and heat." }]);
    setPending(false);
  }

  return (
    <Card className="h-fit p-4 lg:sticky lg:top-24">
      <div className="mb-4 flex items-center justify-between">
        <div className="font-bold">AI Chef</div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close assistant"><X className="h-4 w-4" /></Button>
      </div>
      <div className="space-y-3">
        {messages.map((message, index) => (
          <div key={`${message.content}-${index}`} className={`rounded-xl p-3 text-sm leading-6 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
            {message.content}
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && send()} placeholder="Can I replace cream?" />
        <Button size="icon" onClick={send} disabled={pending} aria-label="Send message">{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}</Button>
      </div>
    </Card>
  );
}

declare global {
  type SpeechRecognitionEventLike = {
    results: { [index: number]: { [index: number]: { transcript: string } } };
  };
  type SpeechRecognitionLike = {
    lang: string;
    onresult: (event: SpeechRecognitionEventLike) => void;
    start: () => void;
  };
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}
