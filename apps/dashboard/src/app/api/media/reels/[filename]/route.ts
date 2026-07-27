import { existsSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";
import { NextResponse } from "next/server";
import { REELS_DIR } from "@/lib/server/assets";

export async function GET(_req: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  if (filename !== basename(filename) || !filename.endsWith(".mp4")) {
    return NextResponse.json({ error: "invalid filename" }, { status: 400 });
  }

  const filePath = join(REELS_DIR, filename);
  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const buffer = readFileSync(filePath);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "video/mp4",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
