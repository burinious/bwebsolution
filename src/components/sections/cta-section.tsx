import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection({
  title = "Let's engineer the future of your business.",
  description = "Bring the strategy, systems, and execution your next stage requires.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-lg border border-emerald-200/70 bg-[linear-gradient(135deg,#081b24,#075f55,#16a34a)] p-8 text-white shadow-2xl shadow-emerald-900/15 sm:p-12 lg:p-16">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100">Next move</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-8 text-emerald-50/90">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-emerald-950 hover:bg-emerald-50">
              <Link href="/book">
                Book a Strategy Session <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/15">
              <Link href="/proposal-request">Request a Proposal</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
