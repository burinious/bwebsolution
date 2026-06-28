import type { Metadata } from "next";
import { ProposalRequestForm } from "@/components/sections/proposal-request-form";

export const metadata: Metadata = {
  title: "Request a Proposal",
  description: "Request a qualified proposal for a website, platform, automation system, SaaS product, or business operating system.",
};

export default function ProposalRequestPage() {
  return (
    <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Proposal request</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Tell us what the business needs to become.</h1>
          <p className="mt-7 text-lg leading-8 text-muted-foreground">
            This lead qualification form helps us understand the business, industry, goals, timeline, budget, and services required before preparing a serious proposal.
          </p>
        </div>
        <ProposalRequestForm />
      </div>
    </section>
  );
}
