import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <h1 className="text-4xl font-black">Recipe not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">That recipe is not in this ChefMind kitchen yet.</p>
      <Button asChild className="mt-6">
        <Link href="/kitchen">Return to kitchen</Link>
      </Button>
    </main>
  );
}
