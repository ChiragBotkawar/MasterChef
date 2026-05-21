import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Heart, MessageCircle, Mic, Sparkles, Timer, Utensils } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MotionDiv, MotionSection } from "@/components/motion";
import { featuredRecipes } from "@/lib/recipes/sample-data";

const features = [
  { icon: Sparkles, title: "Ingredient intelligence", copy: "Ranked recipes with match percentage, missing items, and taste score." },
  { icon: Camera, title: "Fridge scan", copy: "Upload a fridge photo and convert visible ingredients into a cooking plan." },
  { icon: Mic, title: "Voice pantry", copy: "Speak what you have while cooking and let ChefMind structure the list." },
  { icon: MessageCircle, title: "AI chef sidebar", copy: "Ask swaps, rescue a sauce, tune spice, or make a healthier variation." }
];

const testimonials = [
  "It feels like a private chef that understands my fridge.",
  "The match score and optional missing ingredients changed how I shop.",
  "I made dinner in 22 minutes from leftovers I nearly ignored."
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <SiteHeader />
      <section className="surface-grid relative flex min-h-screen items-center px-4 pb-16 pt-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_22%_18%,rgba(240,102,83,.24),transparent_32%),radial-gradient(circle_at_82%_28%,rgba(66,153,128,.22),transparent_30%),linear-gradient(180deg,hsl(var(--background)),hsl(var(--muted)))]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.04fr_.96fr]">
          <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
            <Badge className="border-primary/25 bg-primary/10 text-primary">AI-powered pantry to plate</Badge>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-balance text-5xl font-black tracking-tight md:text-7xl">
                Turn what you have into food you actually crave.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                ChefMind AI scans your ingredients, ranks recipes by fit, explains what is missing, and coaches you while you cook.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/kitchen">
                  What can I make?
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="lg">
                <a href="#recipes">Explore recipes</a>
              </Button>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3 text-sm">
              {["92% match", "18 min ideas", "1-2 missing items"].map((item) => (
                <div key={item} className="glass rounded-xl px-4 py-3 font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </MotionDiv>
          <MotionDiv initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="relative">
            <div className="glass relative overflow-hidden rounded-[2rem] p-3">
              <Image
                priority
                src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=85"
                alt="Fresh ingredients prepared for cooking"
                width={1100}
                height={1300}
                className="aspect-[4/5] rounded-[1.5rem] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/82 p-4 shadow-premium backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-semibold">ChefMind found</span>
                  <Badge className="bg-secondary text-secondary-foreground">4 recipes</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["tomato", "paneer", "garlic", "spinach", "rice"].map((item) => (
                    <span key={item} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="glass absolute -right-4 top-12 hidden rounded-2xl p-4 md:block">
              <Timer className="mb-2 h-5 w-5 text-primary" />
              <p className="text-sm font-semibold">Dinner in 24 min</p>
            </div>
          </MotionDiv>
        </div>
      </section>

      <MotionSection id="how" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black md:text-5xl">From pantry chaos to a clear cooking path.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Add ingredients", "Tune your mood", "Cook with AI guidance"].map((step, index) => (
              <Card key={step} className="p-6">
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">{index + 1}</div>
                <h3 className="text-xl font-bold">{step}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  ChefMind keeps the flow focused, fast, and forgiving, with smart defaults and editable filters.
                </p>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <section id="recipes" className="bg-muted/55 px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <Badge>Featured recipes</Badge>
              <h2 className="mt-4 text-3xl font-black md:text-5xl">High-match dishes with real cooking detail.</h2>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <Link href="/kitchen">Generate yours</Link>
            </Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredRecipes.map((recipe) => (
              <Card key={recipe.slug} className="overflow-hidden">
                <div className="h-44 bg-[linear-gradient(135deg,rgba(240,102,83,.22),rgba(66,153,128,.18)),url('https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center" />
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <Badge>{recipe.matchPercent}% match</Badge>
                    <span className="text-sm font-semibold text-muted-foreground">{recipe.cookTimeMinutes} min</span>
                  </div>
                  <h3 className="text-xl font-bold">{recipe.title}</h3>
                  <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{recipe.summary}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="px-4 py-24">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6">
              <feature.icon className="mb-5 h-6 w-6 text-primary" />
              <h3 className="font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.copy}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="assistant" className="bg-foreground px-4 py-24 text-background dark:bg-card dark:text-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <Badge className="border-white/15 bg-white/10 text-background dark:text-foreground">AI Chef Assistant</Badge>
            <h2 className="mt-5 text-3xl font-black md:text-5xl">Ask the question you normally search mid-recipe.</h2>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
            {["Can I replace cream?", "Yes. Use yogurt off heat for tang, coconut milk for richness, or blended cashews for body.", "Make it spicier but not harsh.", "Bloom chili in oil, then finish with lemon so the heat stays bright."].map((line, index) => (
              <div key={line} className={`mb-3 rounded-xl p-4 text-sm ${index % 2 === 0 ? "bg-white/15" : "bg-primary text-primary-foreground"}`}>
                {line}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {testimonials.map((quote) => (
            <Card key={quote} className="p-6">
              <Heart className="mb-4 h-5 w-5 text-primary" />
              <p className="text-lg font-semibold leading-7">{quote}</p>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <span className="flex items-center gap-2 font-semibold text-foreground">
            <Utensils className="h-4 w-4 text-primary" />
            ChefMind AI
          </span>
          <span>Designed for fast, delightful home cooking.</span>
        </div>
      </footer>
    </main>
  );
}
