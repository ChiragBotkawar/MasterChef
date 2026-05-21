import { ChefHat } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 shadow-premium">
        <ChefHat className="h-5 w-5 animate-pulse text-primary" />
        <span className="font-semibold">ChefMind is plating the experience...</span>
      </div>
    </div>
  );
}
