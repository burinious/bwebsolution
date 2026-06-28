import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({ title, description, icon }: { title: string; description: string; icon?: ReactNode }) {
  return (
    <Card className="group bg-card/80 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8">
      <CardContent className="p-6">
        {icon ? <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary transition-transform group-hover:scale-105">{icon}</div> : null}
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
