import type { Metadata } from "next";
import Link from "next/link";
import { InsightCard } from "@/components/cards/insight-card";
import { CTASection } from "@/components/sections/cta-section";
import { VisualPanel } from "@/components/sections/visual-panel";
import { insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Digital transformation insights on business operating systems, AI automation, institutional infrastructure, product strategy, and engineering.",
};

export default function InsightsPage() {
  const [featured, ...posts] = insights;

  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Insights</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">The B Web Solutions Journal.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              Long-form thinking on business operating systems, AI automation, institutional platforms, product engineering, and the digital infrastructure serious organizations need.
            </p>
          </div>
          <VisualPanel src="/visuals/founder-systems.svg" alt="Abstract strategy and engineering visual for digital transformation insights" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href={`/insights/${featured.slug}`} className="group mb-12 grid gap-8 rounded-lg border border-border bg-white/85 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8 lg:grid-cols-[0.75fr_1.25fr] lg:p-8">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Featured article</p>
              <p className="text-sm text-muted-foreground">{featured.category} / {featured.readTime}</p>
            </div>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{featured.title}</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{featured.excerpt}</p>
              <span className="mt-6 inline-flex text-sm font-semibold text-primary">Read featured article</span>
            </div>
          </Link>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">All articles</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Published thinking</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((insight) => <InsightCard key={insight.slug} {...insight} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
