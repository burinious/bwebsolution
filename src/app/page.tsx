import Link from "next/link";
import { ArrowUpRight, Bot, Building2, ChartNoAxesCombined, CheckCircle2, Cpu, Layers3, Lock, Rocket, ShieldCheck, Workflow, Zap } from "lucide-react";
import { MetricCard } from "@/components/cards/metric-card";
import { ServiceCard } from "@/components/cards/service-card";
import { MotionSection } from "@/components/motion/motion-section";
import { AnimatedHero } from "@/components/sections/animated-hero";
import { CTASection } from "@/components/sections/cta-section";
import { LiveDashboardPreview } from "@/components/sections/live-dashboard-preview";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { caseStudies } from "@/data/case-studies";

export default function Home() {
  const buildCards = [
    ["Digital Experiences", "Conversion-focused websites that create trust and capture qualified demand.", <Layers3 key="layers" className="h-5 w-5" />],
    ["Business Operating Systems", "Dashboards, portals, CRMs, and workflows that reduce operational disorder.", <Workflow key="workflow" className="h-5 w-5" />],
    ["AI Automation", "Practical automations for follow-up, documents, reporting, support, and internal execution.", <Bot key="bot" className="h-5 w-5" />],
    ["Product Engineering", "SaaS, MVPs, and web applications planned around users, data, and deployment reality.", <Cpu key="cpu" className="h-5 w-5" />],
    ["Institutional Platforms", "Digital systems for schools, universities, NGOs, churches, and public-facing institutions.", <Building2 key="building" className="h-5 w-5" />],
    ["Growth & Optimization", "Performance, analytics, SEO, and continuous improvement after launch.", <ChartNoAxesCombined key="chart" className="h-5 w-5" />],
  ] as const;

  return (
    <>
      <AnimatedHero />
      <div className="border-y border-border bg-white px-4 py-5 text-center text-sm font-medium text-muted-foreground">
        Digital Transformation Engineering for businesses and institutions that need more than a brochure website.
      </div>

      <MotionSection className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="What we do"
            title="We build the digital systems behind modern operations."
            description="B Web Solutions designs and engineers websites, platforms, automations, products, and operating systems for organizations that need clearer processes, stronger digital presence, and better execution."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {buildCards.map(([title, description, icon]) => (
              <ServiceCard key={title} title={title} description={description} icon={icon} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-slate-950 px-4 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Why we are different</p>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              We do not separate design from operations.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
              A website should create trust. A platform should reduce friction. Automation should remove repeated work. We connect those parts into a business system instead of treating each request as an isolated task.
            </p>
            <Button asChild className="mt-8 bg-white text-slate-950 hover:bg-emerald-50">
              <Link href="/proposal-request">Request a Proposal</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Research", "Understand workflows, users, constraints, and business goals."],
              ["System", "Design the operating layer before committing to screens and code."],
              ["Delivery", "Engineer, launch, measure, and support the platform."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <p className="mb-4 font-mono text-sm text-emerald-300">{title}</p>
                <p className="text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Methodology" title="A clear delivery path from business problem to supported launch." />
          <ProcessTimeline />
        </div>
      </MotionSection>

      <LiveDashboardPreview />

      <MotionSection className="bg-muted/60 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Product proof</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">We do not only talk about product engineering. We build products.</h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              SapaTracker is a live product that reflects how B Web Solutions thinks: identify a real behavior problem, define the operating workflow, and ship a focused product people can use.
            </p>
          </div>
          <a
            href="https://app.sapatracker.com"
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-lg border border-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8"
          >
            <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-slate-950 p-7 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Personal Finance OS</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight">SapaTracker</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Budgeting and spending visibility built around everyday money behavior.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  Open app.sapatracker.com <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <div className="grid gap-4 p-7">
                {[
                  ["Problem", "People track money across alerts, memory, and scattered notes."],
                  ["System", "Turn spending behavior into categories, visibility, and simple decisions."],
                  ["Product", "Ship a focused app before expanding into heavier finance features."],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-md border border-border bg-background p-4">
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </a>
        </div>
      </MotionSection>

      <MotionSection className="bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Proof themes"
            title="Real project directions, clearly marked."
            description="We do not fabricate client logos or testimonials. These are the project categories B Web Solutions is building around and can expand into full case studies when approved."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <Card key={study.title} className="bg-white/85">
                <CardContent className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{study.type}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{study.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{study.solution}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Standards" title="Built for organizations that cannot afford fragile systems." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["AI-first engineering", "AI is used to accelerate planning, delivery, testing, and operations without replacing engineering review.", <Bot key="a" className="h-5 w-5" />],
              ["Secure by design", "Access, data handling, deployment posture, and operational continuity are considered from the start.", <ShieldCheck key="b" className="h-5 w-5" />],
              ["Scalable architecture", "Systems are structured so future workflows, modules, and products can be added without rebuilding from scratch.", <Rocket key="c" className="h-5 w-5" />],
              ["Performance optimized", "Pages, interfaces, and workflows are designed to load quickly and stay usable on real devices.", <Zap key="d" className="h-5 w-5" />],
              ["Strategy-led delivery", "Execution starts from business outcomes, not a list of disconnected feature requests.", <CheckCircle2 key="e" className="h-5 w-5" />],
              ["Long-term support", "Launch is not the finish line. Maintenance, iteration, and measurement keep the system valuable.", <Lock key="f" className="h-5 w-5" />],
            ].map(([title, description, icon]) => (
              <MetricCard key={title as string} title={title as string} description={description as string} icon={icon} />
            ))}
          </div>
        </div>
      </MotionSection>

      <CTASection
        title="Let's Build the Future of Your Business."
        description="Whether you're launching a startup, modernizing an institution, or scaling an established business, we're ready to engineer your next digital platform."
      />
    </>
  );
}
