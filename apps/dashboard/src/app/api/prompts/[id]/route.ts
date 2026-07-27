import { NextResponse } from "next/server";
import { deletePrompt } from "@/lib/server/prompts";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  deletePrompt(id);
  return NextResponse.json({ ok: true });
}
