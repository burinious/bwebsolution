"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VisualPanel } from "@/components/sections/visual-panel";

export function AnimatedHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="noise-overlay bg-premium overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" /> We engineer digital businesses.
          </p>
          <h1 className="text-balance max-w-5xl text-5xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
            Digital transformation engineered for serious organizations.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            B Web Solutions designs and builds websites, platforms, AI automations, SaaS products, and business operating systems for teams that need dependable digital infrastructure.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="glow">
              <Link href="/book">Book a Strategy Session <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="absolute -inset-6 rounded-lg bg-emerald-300/20 blur-3xl" />
          <VisualPanel
            src="/visuals/engineering-system.svg"
            alt="Abstract digital transformation system architecture showing connected platforms, workflows, and operating layers"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
