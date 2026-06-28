import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ProductCardProps = {
  name: string;
  label: string;
  description: string;
  status: string;
  href?: string;
  cta?: string;
};

export function ProductCard({ name, label, description, status, href, cta }: ProductCardProps) {
  const card = (
    <Card className="group h-full overflow-hidden bg-white/85 backdrop-blur hover:-translate-y-1 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-950/10">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{status}</p>
            <CardTitle className="text-2xl">{name}</CardTitle>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-muted text-muted-foreground transition-all group-hover:bg-emerald-100 group-hover:text-primary">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-medium text-foreground">{label}</p>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
        {href ? <p className="mt-5 text-sm font-semibold text-primary">{cta ?? "Visit product"}</p> : null}
        <div className="mt-6 h-1.5 rounded-full bg-muted">
          <div className="h-1.5 w-1/3 rounded-full bg-primary transition-all duration-500 group-hover:w-2/3" />
        </div>
      </CardContent>
    </Card>
  );

  if (!href) {
    return card;
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block h-full" aria-label={`${cta ?? "Visit product"}: ${name}`}>
      {card}
    </a>
  );
}
