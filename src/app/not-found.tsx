import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-grid px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">404</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">This page is not in the system yet.</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          The route you opened does not exist. Return home or book a strategy session to discuss what should be built next.
        </p>
        <Button asChild className="mt-8" variant="glow">
          <Link href="/"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
        </Button>
      </div>
    </section>
  );
}
