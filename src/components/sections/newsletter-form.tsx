"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    if (!response.ok || !result.ok) {
      setStatus("error");
      setMessage(result.errors?.email ?? result.message ?? "Could not subscribe.");
      return;
    }

    setStatus("success");
    setMessage("Subscribed. You will receive practical digital transformation insights.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-white/10 bg-white/[0.04] p-3 shadow-inner shadow-white/5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <div className="group flex min-h-12 items-center gap-2 rounded-md border border-white/20 bg-white px-3 shadow-sm transition-colors focus-within:border-emerald-300 focus-within:ring-2 focus-within:ring-emerald-300/20">
        <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-primary sm:flex">
          <Mail className="h-4 w-4" />
        </span>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          placeholder="you@company.com"
          className="h-10 border-0 bg-transparent px-0 text-slate-950 placeholder:text-slate-500 focus-visible:ring-0"
          required
        />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-emerald-400 px-4 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : status === "success" ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <ArrowRight className="h-4 w-4" />}
          <span>{status === "loading" ? "Joining" : status === "success" ? "Joined" : "Join"}</span>
        </button>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-400">
        Monthly notes on business systems, AI automation, and digital infrastructure. No noise.
      </p>
      {message ? (
        <p className={status === "error" ? "mt-3 rounded-md bg-red-500/10 px-3 py-2 text-xs text-red-200" : "mt-3 rounded-md bg-emerald-300/10 px-3 py-2 text-xs text-emerald-200"} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
