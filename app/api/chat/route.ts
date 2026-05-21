import { NextResponse } from "next/server";
import { z } from "zod";
import { getAiProvider } from "@/lib/ai/provider";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(1000) })).min(1).max(12)
});

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const limited = rateLimit(`chat:${ip}`, 20);
  if (!limited.ok) return NextResponse.json({ message: "Chef chat is busy. Please retry in a minute." }, { status: 429 });

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ message: "Invalid chat payload" }, { status: 400 });
  const answer = await getAiProvider().chat(parsed.data);
  return NextResponse.json({ answer });
}
