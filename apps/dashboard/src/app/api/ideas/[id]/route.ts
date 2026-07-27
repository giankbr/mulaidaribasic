import { NextResponse } from "next/server";
import { deleteIdea, markIdeaUsed } from "@/lib/server/ideas";

export async function PATCH(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  markIdeaUsed(id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  deleteIdea(id);
  return NextResponse.json({ ok: true });
}
