import { NextResponse } from "next/server";
import { getAiProvider } from "@/lib/ai/provider";
import { rateLimit } from "@/lib/rate-limit";
import { recipeRequestSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const limited = rateLimit(`recommend:${ip}`);
  if (!limited.ok) return NextResponse.json({ message: "Too many recipe requests. Please try again shortly." }, { status: 429 });

  const body = await request.json();
  const parsed = recipeRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Invalid recipe request", issues: parsed.error.flatten() }, { status: 400 });

  const data = await getAiProvider().recommendRecipes(parsed.data);
  return NextResponse.json(data);
}
