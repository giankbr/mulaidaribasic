import { NextRequest, NextResponse } from "next/server";
import { createPrompt, listPrompts } from "@/lib/server/prompts";

export async function GET() {
  return NextResponse.json({ prompts: listPrompts() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, template, category } = body as { name: string; template: string; category?: string };

  if (!name || typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ error: "name required" }, { status: 400 });
  }
  if (!template || typeof template !== "string" || !template.trim()) {
    return NextResponse.json({ error: "template required" }, { status: 400 });
  }

  const prompt = createPrompt(name.trim(), template.trim(), category?.trim() || null);
  return NextResponse.json({ prompt }, { status: 201 });
}
