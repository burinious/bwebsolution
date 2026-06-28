import type { Metadata } from "next";
import { ProductCard } from "@/components/cards/product-card";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { VisualPanel } from "@/components/sections/visual-panel";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore the B Web Solutions product ecosystem: BOS, B Proposal, B Blueprint, B CRM, B School OS, SapaTracker, and AI Agents.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Products</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Current tools, prototypes, and product roadmap.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              B Web Solutions turns repeated operational problems into reusable systems. Some products are internal tools, some are prototypes, and others are roadmap directions. They are presented clearly to avoid overpromising.
            </p>
          </div>
          <VisualPanel src="/visuals/engineering-system.svg" alt="Product ecosystem visual showing connected operating systems, proposal tools, school systems, and automation agents" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Product ecosystem" description="A transparent view of what exists as an internal product direction, prototype, roadmap item, or service-enabled capability." />
          <div className="grid gap-10">
            {[
              ["Internal product directions", products.filter((product) => product.status === "Internal product")],
              ["Prototype and service-enabled capabilities", products.filter((product) => product.status === "Prototype" || product.status === "Service capability")],
              ["Roadmap concepts", products.filter((product) => product.status === "Roadmap")],
            ].map(([group, items]) => (
              <div key={group as string}>
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-border pb-3">
                  <h2 className="text-2xl font-semibold tracking-tight">{group as string}</h2>
                  <span className="rounded-md bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{(items as typeof products).length} items</span>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {(items as typeof products).map((product) => <ProductCard key={product.name} {...product} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Need a product like this for your business?" description="We can turn your workflows, expertise, or market idea into a product roadmap and buildable platform." />
    </>
  );
}
