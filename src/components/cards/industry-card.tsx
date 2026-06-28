import { Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function IndustryCard({ name, description }: { name: string; description: string }) {
  return (
    <Card className="group h-full bg-white/75 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8">
      <CardHeader>
        <Building2 className="mb-4 h-6 w-6 text-primary transition-transform group-hover:scale-110" />
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
