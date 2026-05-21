"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="max-w-md p-6 text-center">
        <AlertTriangle className="mx-auto mb-4 h-8 w-8 text-primary" />
        <h1 className="text-2xl font-black">Something overcooked.</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">ChefMind hit an unexpected issue. Retry and your kitchen state will stay intact where possible.</p>
        <Button className="mt-5" onClick={reset}>Try again</Button>
      </Card>
    </main>
  );
}
