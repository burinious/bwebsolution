import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your B Web Solutions request has been received.",
};

export default function ThankYouPage() {
  return (
    <section className="bg-grid px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Request received.</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Thank you. Your submission has been stored and the B Web Solutions team will review it. If the project is a fit, the next step is a focused strategy conversation.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="glow"><Link href="/book">Book Strategy Session</Link></Button>
          <Button asChild variant="outline"><Link href="/products">Explore Solutions</Link></Button>
        </div>
      </div>
    </section>
  );
}
