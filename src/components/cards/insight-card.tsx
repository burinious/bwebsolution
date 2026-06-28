import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function InsightCard({
  title,
  excerpt,
  category,
  slug,
  date,
  readTime,
}: {
  title: string;
  excerpt: string;
  category: string;
  slug: string;
  date: string;
  readTime: string;
}) {
  return (
    <Link href={`/insights/${slug}`} className="group block h-full">
      <Card className="h-full bg-white/85 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8">
        <CardContent className="p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span>{category}</span>
            <span className="text-muted-foreground">{new Date(date).getFullYear()}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{excerpt}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Read article <span className="text-muted-foreground">({readTime})</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
