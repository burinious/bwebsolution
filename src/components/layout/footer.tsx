import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { NewsletterForm } from "@/components/sections/newsletter-form";

const companyLinks = [
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Products", "/products"],
  ["Case Studies", "/case-studies"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr_1.1fr]">
          <div>
            <p className="text-2xl font-semibold">B Web Solutions</p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              Digital Transformation Engineering Company for websites, business platforms, AI automations, SaaS products, and operating systems.
            </p>
            <a href="mailto:hello@bwebsolutions.com" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200">
              <Mail className="h-4 w-4" /> hello@bwebsolutions.com
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Company</p>
              <div className="grid gap-3">
                {companyLinks.map(([label, href]) => (
                  <Link key={href} href={href} className="text-sm text-slate-300 transition-colors hover:text-white">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Product</p>
              <div className="grid gap-3">
                <a href="https://app.sapatracker.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white">
                  SapaTracker <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <Link href="/products" className="text-sm text-slate-300 transition-colors hover:text-white">Product roadmap</Link>
                <Link href="/proposal-request" className="text-sm text-slate-300 transition-colors hover:text-white">Request proposal</Link>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Newsletter</p>
            <p className="mb-4 text-sm leading-6 text-slate-300">One practical note each month on digital transformation, AI automation, and business systems.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} B Web Solutions.</p>
          <p>We Engineer Digital Businesses.</p>
        </div>
      </div>
    </footer>
  );
}
