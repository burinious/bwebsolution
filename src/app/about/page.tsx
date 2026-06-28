import type { Metadata } from "next";
import { Cpu, Layers3, Lightbulb, Workflow } from "lucide-react";
import { MetricCard } from "@/components/cards/metric-card";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { VisualPanel } from "@/components/sections/visual-panel";

export const metadata: Metadata = {
  title: "About",
  description: "B Web Solutions builds digital infrastructure for businesses and institutions through strategy, engineering, automation, and AI.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">About B Web Solutions</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">A digital transformation engineering company.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              B Web Solutions helps businesses and institutions move beyond isolated websites into structured digital systems. The company combines product strategy, engineering, automation, and AI to build platforms that improve how organizations operate.
            </p>
          </div>
          <VisualPanel src="/visuals/founder-systems.svg" alt="Abstract founder systems visual showing strategy, engineering, and automation as one connected product architecture" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader align="left" eyebrow="Founder perspective" title="Led by product systems thinking." description="The founder is positioned as a Product Systems Engineer: someone who sees websites, workflows, automations, and products as one connected business architecture." />
          <div className="grid gap-5 sm:grid-cols-2">
            <MetricCard title="Product strategy" description="Clarifying what should be built, why it matters, and how it supports growth." icon={<Lightbulb className="h-5 w-5" />} />
            <MetricCard title="Engineering" description="Turning ideas into reliable interfaces, platforms, integrations, and cloud systems." icon={<Cpu className="h-5 w-5" />} />
            <MetricCard title="Automation" description="Removing repetitive work and connecting the tools that run the business." icon={<Workflow className="h-5 w-5" />} />
            <MetricCard title="Digital infrastructure" description="Building foundations that can support future products, teams, and processes." icon={<Layers3 className="h-5 w-5" />} />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
