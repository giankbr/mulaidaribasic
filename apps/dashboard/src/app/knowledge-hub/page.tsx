import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listKnowledge } from "@/lib/server/knowledge";

export default function KnowledgeHubPage() {
  const items = listKnowledge();
  const reels = items.filter((i) => i.type === "reel").length;
  const carousels = items.filter((i) => i.type === "carousel").length;

  return (
    <>
      <PageHeader
        title="Knowledge Hub"
        description="Referensi materi & sumber untuk konten edukasi IT — index dari content/reels dan content/microblog."
      />

      <div className="mb-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
        <span>{items.length} materi</span>
        <span>·</span>
        <span>{reels} reel</span>
        <span>·</span>
        <span>{carousels} carousel</span>
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Belum ada materi. Generate script/microblog dulu lewat pipeline.
          </CardContent>
        </Card>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tipe</TableHead>
              <TableHead>Judul</TableHead>
              <TableHead>Pillar</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={`${item.type}-${item.slug}`}>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {item.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/knowledge-hub/${item.type}/${item.slug}`}
                    className="font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">{item.pillar}</TableCell>
                <TableCell className="text-muted-foreground">{item.date}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="capitalize">
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  );
}
