import Link from "next/link";
import { ChefHat, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow">
            <ChefHat className="h-5 w-5" />
          </span>
          <span>ChefMind AI</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#recipes">Recipes</a>
          <a href="#assistant">AI Chef</a>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="/kitchen">
              <Sparkles className="h-4 w-4" />
              Start
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
