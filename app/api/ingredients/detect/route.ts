import { NextResponse } from "next/server";
import { getAiProvider } from "@/lib/ai/provider";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const limited = rateLimit(`detect:${ip}`, 10);
  if (!limited.ok) return NextResponse.json({ message: "Image scanning is temporarily rate limited." }, { status: 429 });

  const form = await request.formData();
  const file = form.get("image");
  if (!(file instanceof File)) return NextResponse.json({ message: "Upload an image file." }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ message: "Only image uploads are supported." }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return NextResponse.json({ message: "Image must be smaller than 4MB." }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = await getAiProvider().detectIngredientsFromImage({ base64Image: buffer.toString("base64"), mimeType: file.type });
  return NextResponse.json(detected);
}
