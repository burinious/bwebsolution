import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CTASection } from "@/components/sections/cta-section";
import { Button } from "@/components/ui/button";
import { getInsightBySlug, insights } from "@/data/insights";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    return {
      title: "Insight Not Found",
    };
  }

  return {
    title: insight.title,
    description: insight.excerpt,
    openGraph: {
      title: insight.title,
      description: insight.excerpt,
      type: "article",
      publishedTime: insight.date,
      authors: [insight.author],
    },
  };
}

export default async function InsightPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  return (
    <>
      <article className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Button asChild variant="ghost" className="mb-8 px-0">
            <Link href="/insights"><ArrowLeft className="h-4 w-4" /> Back to Insights</Link>
          </Button>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{insight.category}</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{insight.title}</h1>
          <p className="mt-7 text-xl leading-9 text-muted-foreground">{insight.excerpt}</p>
          <div className="mt-8 flex flex-wrap gap-3 border-y border-border py-4 text-sm text-muted-foreground">
            <span>{insight.author}</span>
            <span>/</span>
            <time dateTime={insight.date}>{new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(new Date(insight.date))}</time>
            <span>/</span>
            <span>{insight.readTime}</span>
          </div>
        </div>
      </article>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-slate max-w-none">
            {insight.sections.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-3xl font-semibold tracking-tight text-foreground">{section.heading}</h2>
                <div className="mt-5 grid gap-5">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-9 text-muted-foreground">{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Want this thinking applied to your business?" description="Book a strategy session and we will map the digital systems your organization actually needs." />
    </>
  );
}
