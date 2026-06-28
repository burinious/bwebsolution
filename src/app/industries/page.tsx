import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { VisualPanel } from "@/components/sections/visual-panel";
import { Card, CardContent } from "@/components/ui/card";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Digital platforms and operating systems for education, SMEs, churches, NGOs, healthcare, real estate, logistics, finance, hospitality, and institutions.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Industries</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Digital systems shaped around sector realities.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              Education, healthcare, finance, real estate, hospitality, NGOs, and institutions each have different workflows and trust requirements. We build around the way each organization actually operates.
            </p>
          </div>
          <VisualPanel src="/visuals/institution-platform.svg" alt="Institutional platform interface visual showing portals, records, dashboards, and stakeholder systems" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            title="Sector-specific operating problems"
            description="Each industry needs a different digital layer. The work starts by understanding the operational pressure, then designing the platform modules that remove friction."
          />
          <div className="grid gap-6">
            {industries.map((industry, index) => (
              <Card key={industry.name} className="overflow-hidden bg-white/85">
                <CardContent className="grid gap-0 p-0 lg:grid-cols-[0.65fr_1.35fr]">
                  <div className="bg-slate-950 p-7 text-white lg:p-8">
                    <p className="font-mono text-sm text-emerald-300">{String(index + 1).padStart(2, "0")}</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight">{industry.name}</h2>
                    <p className="mt-5 text-sm leading-7 text-slate-300">{industry.problem}</p>
                  </div>
                  <div className="grid gap-6 p-7 lg:grid-cols-[1fr_0.8fr] lg:p-8">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">System direction</p>
                      <p className="mt-3 text-base leading-8 text-muted-foreground">{industry.solution}</p>
                      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Business outcome</p>
                      <p className="mt-3 text-base leading-8 text-muted-foreground">{industry.outcome}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-5">
                      <p className="font-semibold">Possible modules</p>
                      <ul className="mt-4 grid gap-3">
                        {industry.modules.map((module) => (
                          <li key={module} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-primary" /> {module}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
