import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceCard({ title, description, icon }: { title: string; description: string; icon?: ReactNode }) {
  return (
    <Card className="group h-full bg-white/80 backdrop-blur hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8">
      <CardHeader>
        {icon ? <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary transition-transform group-hover:scale-105">{icon}</div> : null}
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
