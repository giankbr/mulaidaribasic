import { NextRequest, NextResponse } from "next/server";
import { createIdea, listIdeas } from "@/lib/server/ideas";
import type { IdeaFormat } from "@/types/idea";

export async function GET() {
  return NextResponse.json({ ideas: listIdeas() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { text, format, pillar, tags } = body as {
    text: string;
    format: IdeaFormat;
    pillar?: string;
    tags?: string[];
  };

  if (!text || typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "text required" }, { status: 400 });
  }
  if (format !== "reel" && format !== "carousel") {
    return NextResponse.json({ error: "invalid format" }, { status: 400 });
  }

  const idea = createIdea(text.trim(), format, pillar?.trim() || null, tags ?? []);
  return NextResponse.json({ idea }, { status: 201 });
}
