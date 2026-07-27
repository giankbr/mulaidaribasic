import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getKnowledge, type KnowledgeType } from "@/lib/server/knowledge";
import { cn } from "@/lib/utils";

const VALID: KnowledgeType[] = ["reel", "carousel"];

export default async function KnowledgeDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;
  if (!VALID.includes(type as KnowledgeType)) notFound();

  const result = getKnowledge(type as KnowledgeType, slug);
  if (!result) notFound();

  const { item, body } = result;

  return (
    <>
      <Link
        href="/knowledge-hub"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-2 -ml-2 gap-1.5")}
      >
        <ArrowLeft className="size-3.5" />
        Knowledge Hub
      </Link>

      <PageHeader
        title={item.title}
        description={item.relPath}
        action={
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline" className="capitalize">
              {item.type}
            </Badge>
            <Badge variant="secondary">{item.pillar}</Badge>
            <Badge variant="secondary" className="capitalize">
              {item.status}
            </Badge>
          </div>
        }
      />

      <pre className="overflow-x-auto rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed whitespace-pre-wrap">
        {body}
      </pre>
    </>
  );
}
