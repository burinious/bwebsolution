import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/sections/cta-section";
import { SectionHeader } from "@/components/sections/section-header";
import { VisualPanel } from "@/components/sections/visual-panel";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Website design, web applications, SaaS development, AI automation, business systems, e-commerce, cloud deployment, and support.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Services</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Strategy, software, automation, and support.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
              We design and engineer the digital systems that help organizations present clearly, operate with structure, and scale without relying on scattered manual processes.
            </p>
          </div>
          <VisualPanel src="/visuals/engineering-system.svg" alt="Digital engineering system visual representing services across websites, platforms, automation, and operating systems" />
        </div>
      </section>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Service capabilities" description="Each engagement is shaped around business goals, operational gaps, and the technical foundation needed to deliver." />
          <div className="mb-10 grid gap-5 lg:grid-cols-3">
            {[
              ["Digital presence", "For organizations that need credibility, clearer positioning, and better lead capture."],
              ["Operations systems", "For teams that need portals, dashboards, CRM/ERP workflows, and automation."],
              ["Product engineering", "For founders and institutions turning workflows or ideas into scalable software."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-lg border border-border bg-slate-950 p-6 text-white">
                <p className="text-lg font-semibold">{title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-6">
            {services.map((service) => (
              <Card key={service.title} className="bg-white/85">
                <CardContent className="grid gap-8 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{service.title}</h2>
                    <p className="mt-4 text-muted-foreground">{service.summary}</p>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <p className="font-semibold">Who it is for</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.for}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Business benefit</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.benefit}</p>
                    </div>
                    <div>
                      <p className="font-semibold">Example deliverables</p>
                      <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>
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
