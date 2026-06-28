import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Book a Strategy Session",
  description: "Book a strategy session with B Web Solutions to discuss digital transformation, AI automation, product engineering, and business operating systems.",
};

export default function BookPage() {
  return (
    <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Strategy session</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Book a focused business systems conversation.</h1>
          <p className="mt-7 text-lg leading-8 text-muted-foreground">
            Use this form to request a strategy session. We will review your business context, current digital gaps, and the best next move before proposing any build.
          </p>
        </div>
        <ContactForm endpoint="/api/booking" submitLabel="Request Strategy Session" defaultService="Strategy" />
      </div>
    </section>
  );
}
