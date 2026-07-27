import { existsSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";
import { NextResponse } from "next/server";
import { MICROBLOG_DIR } from "@/lib/server/assets";

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".txt": "text/plain",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string; filename: string }> },
) {
  const { slug, filename } = await params;
  if (slug !== basename(slug) || filename !== basename(filename)) {
    return NextResponse.json({ error: "invalid path" }, { status: 400 });
  }

  const ext = filename.slice(filename.lastIndexOf("."));
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    return NextResponse.json({ error: "unsupported file type" }, { status: 400 });
  }

  const filePath = join(MICROBLOG_DIR, slug, filename);
  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const buffer = readFileSync(filePath);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
