import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Flame, Play, Sparkles, Users, type LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { featuredRecipes } from "@/lib/recipes/sample-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = featuredRecipes.find((item) => item.slug === slug);
  if (!recipe) return { title: "Recipe" };
  return {
    title: recipe.title,
    description: recipe.summary,
    openGraph: {
      title: recipe.title,
      description: recipe.summary,
      type: "article"
    }
  };
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const recipe = featuredRecipes.find((item) => item.slug === slug);
  if (!recipe) notFound();

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <main className="surface-grid min-h-screen px-4 pb-16 pt-28">
      <SiteHeader />
      <div className="mx-auto max-w-6xl">
        <Button asChild variant="glass" className="mb-5">
          <Link href="/kitchen">
            <ArrowLeft className="h-4 w-4" />
            Back to kitchen
          </Link>
        </Button>

        <section className="glass overflow-hidden rounded-[2rem]">
          <div className="grid min-h-[520px] lg:grid-cols-[1.05fr_.95fr]">
            <div className="flex flex-col justify-end bg-[linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.54)),url('https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center p-8 text-white">
              <Badge className="w-fit border-white/30 bg-white/15 text-white">{recipe.cuisine}</Badge>
              <h1 className="mt-5 max-w-2xl text-balance text-4xl font-black md:text-6xl">{recipe.title}</h1>
              <p className="mt-4 max-w-xl text-white/82">{recipe.summary}</p>
            </div>
            <div className="bg-background/85 p-6 backdrop-blur-xl md:p-8">
              <div className="grid grid-cols-2 gap-3">
                <HeroMetric icon={Clock} label="Total time" value={`${totalTime} min`} />
                <HeroMetric icon={Users} label="Servings" value={`${recipe.servings}`} />
                <HeroMetric icon={Flame} label="Calories" value={`${recipe.calories}`} />
                <HeroMetric icon={Sparkles} label="Taste score" value={`${recipe.tasteScore}`} />
              </div>
              <div className="mt-8">
                <div className="mb-2 flex justify-between text-sm font-semibold">
                  <span>Ingredient match</span>
                  <span>{recipe.matchPercent}%</span>
                </div>
                <Progress value={recipe.matchPercent} />
              </div>
              <div className="mt-8 rounded-2xl border bg-card p-5">
                <div className="mb-4 flex items-center gap-2 font-bold">
                  <Play className="h-5 w-5 text-primary" />
                  Video guide
                </div>
                <div className="flex aspect-video items-center justify-center rounded-xl bg-muted text-sm font-semibold text-muted-foreground">
                  Premium cooking video module
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.72fr_1.28fr]">
          <aside className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-black">Ingredients</h2>
              <div className="mt-4 space-y-3">
                {recipe.ingredients.map((ingredient) => (
                  <div key={ingredient} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm">
                    <span className="font-semibold capitalize">{ingredient}</span>
                    <span className="text-muted-foreground">to taste</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <h2 className="text-xl font-black">Nutrition</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Nutrition label="Protein" value={`${recipe.proteinGrams}g`} />
                <Nutrition label="Carbs" value={`${recipe.carbsGrams}g`} />
                <Nutrition label="Fat" value={`${recipe.fatGrams}g`} />
                <Nutrition label="Calories" value={`${recipe.calories}`} />
              </div>
            </Card>
          </aside>

          <section className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-black">Cooking steps</h2>
              <div className="mt-6 space-y-5">
                {recipe.instructions.map((step, index) => (
                  <div key={step} className="grid gap-4 rounded-2xl border bg-background/65 p-4 md:grid-cols-[52px_1fr]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-black text-primary-foreground">{index + 1}</div>
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="font-bold">Step {index + 1}</h3>
                        <Badge>{Math.max(4, Math.round(recipe.cookTimeMinutes / recipe.instructions.length))} min</Badge>
                      </div>
                      <p className="leading-7 text-muted-foreground">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-black">AI chef tips</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {recipe.chefTips.map((tip) => (
                  <div key={tip} className="rounded-2xl bg-secondary p-4 text-sm font-semibold leading-6 text-secondary-foreground">
                    {tip}
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>
      </div>
    </main>
  );
}

function HeroMetric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <Icon className="mb-4 h-5 w-5 text-primary" />
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-xl font-black">{value}</div>
    </div>
  );
}

function Nutrition({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-lg font-black">{value}</div>
    </div>
  );
}
