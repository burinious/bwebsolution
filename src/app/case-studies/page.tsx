import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { VisualPanel } from "@/components/sections/visual-panel";
import { Card, CardContent } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Project directions and approved story formats for SapaTracker, university platforms, institutional systems, and business website transformation.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Case studies</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Proof points in progress.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              These project directions define the type of transformation B Web Solutions is built to deliver. Full client stories should be published only when approved for public use.
            </p>
          </div>
          <VisualPanel src="/visuals/engineering-system.svg" alt="Abstract project architecture visual for case study systems, workflows, and digital infrastructure" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Selected transformation stories" description="No fabricated client logos, metrics, or testimonials. These are real product directions and service patterns that can become public case studies when approved." />
          <div className="grid gap-6">
            {caseStudies.map((study) => (
              <Card key={study.title} className="overflow-hidden bg-white/85">
                <CardContent className="grid gap-0 p-0 lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="bg-slate-950 p-7 text-white lg:p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">{study.type}</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight">{study.title}</h2>
                    <p className="mt-5 text-sm leading-7 text-slate-300">{study.context}</p>
                    <span className="mt-6 inline-flex rounded-md bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                      {study.status}
                    </span>
                  </div>
                  <div className="grid gap-4 p-7 sm:grid-cols-2 lg:p-8">
                    {[
                      ["Problem", study.challenge],
                      ["Approach", study.approach],
                      ["Solution", study.solution],
                      ["Next step", study.nextStep],
                    ].map(([label, text]) => (
                      <div key={label} className="rounded-md border border-border bg-background p-4">
                        <p className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4 text-primary" /> {label}</p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                      </div>
                    ))}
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
