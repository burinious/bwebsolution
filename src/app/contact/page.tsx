import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { VisualPanel } from "@/components/sections/visual-panel";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a strategy session with B Web Solutions for websites, web applications, AI automation, SaaS, and business operating systems.",
};

export default function ContactPage() {
  return (
    <section className="bg-grid px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Start a serious project conversation.</h1>
          <p className="mt-7 text-lg leading-8 text-muted-foreground">
            Tell us what you want to build, improve, or automate. We will use the conversation to understand your business goals, constraints, and best next step.
          </p>
          <div className="mt-8 grid gap-3">
            <Button asChild variant="outline" className="justify-start">
              <a href="mailto:hello@bwebsolutions.com"><Mail className="h-4 w-4" /> hello@bwebsolutions.com</a>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link href="/proposal-request"><FileText className="h-4 w-4" /> Request a Proposal</Link>
            </Button>
          </div>
          <VisualPanel className="mt-8 hidden lg:block" src="/visuals/institution-platform.svg" alt="Digital platform visual representing project enquiry and strategy session planning" />
        </div>
        <ContactForm submitLabel="Send Project Enquiry" />
      </div>
    </section>
  );
}
