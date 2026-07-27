import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { IdeaBoard } from "@/components/ideas/idea-board";
import { buttonVariants } from "@/components/ui/button";
import { listIdeas } from "@/lib/server/ideas";
import { cn } from "@/lib/utils";

export default function IdeaVaultPage() {
  const ideas = listIdeas();
  const fresh = ideas.filter((i) => i.status === "new").length;
  const used = ideas.filter((i) => i.status === "used").length;

  return (
    <>
      <PageHeader
        title="Ideas"
        description="Parkir ide konten sebelum masuk calendar atau Assistant."
        action={
          <Link
            href="/assistant"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Buka assistant
          </Link>
        }
      />

      <div className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span>
          <span className="font-medium text-foreground">{ideas.length}</span> ide
        </span>
        <span aria-hidden>·</span>
        <span>
          <span className="font-medium text-foreground">{fresh}</span> baru
        </span>
        <span aria-hidden>·</span>
        <span>
          <span className="font-medium text-foreground">{used}</span> dipakai
        </span>
      </div>

      <IdeaBoard initialIdeas={ideas} />
    </>
  );
}
