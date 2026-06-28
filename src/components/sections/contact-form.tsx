"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type ContactFormProps = {
  endpoint?: "/api/contact" | "/api/booking";
  submitLabel?: string;
  defaultService?: string;
};

export function ContactForm({ endpoint = "/api/contact", submitLabel = "Book a Strategy Session", defaultService }: ContactFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    setErrors({});

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setStatus("error");
        setMessage(result.message ?? "Something went wrong. Please try again.");
        setErrors(result.errors ?? {});
        return;
      }

      setStatus("success");
      router.push(result.redirectTo ?? "/thank-you");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or email hello@bwebsolutions.com.");
    }
  }

  return (
    <form
      className="grid gap-5 rounded-lg border border-border bg-white/85 p-6 shadow-xl shadow-emerald-950/5 sm:p-8"
      onSubmit={onSubmit}
      noValidate
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Your name" required aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="text-sm text-red-600">{errors.name}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@company.com" required aria-invalid={Boolean(errors.email)} />
          {errors.email ? <p className="text-sm text-red-600">{errors.email}</p> : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="company">Company or institution</Label>
          <Input id="company" name="company" placeholder="Organization name" required aria-invalid={Boolean(errors.company)} />
          {errors.company ? <p className="text-sm text-red-600">{errors.company}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+234..." required aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <p className="text-sm text-red-600">{errors.phone}</p> : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="grid gap-2">
          <Label>Service interest</Label>
          <Select name="service" defaultValue={defaultService}>
            <SelectTrigger><SelectValue placeholder="Select service" /></SelectTrigger>
            <SelectContent>
              {["Website", "Web app", "AI automation", "SaaS", "School OS", "CRM/ERP", "Strategy"].map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service ? <p className="text-sm text-red-600">{errors.service}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label>Budget range</Label>
          <Select name="budget">
            <SelectTrigger><SelectValue placeholder="Select budget" /></SelectTrigger>
            <SelectContent>
              {["Under $1k", "$1k - $3k", "$3k - $8k", "$8k - $20k", "$20k+"].map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.budget ? <p className="text-sm text-red-600">{errors.budget}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label>Timeline</Label>
          <Select name="timeline">
            <SelectTrigger><SelectValue placeholder="Select timeline" /></SelectTrigger>
            <SelectContent>
              {["ASAP", "2-4 weeks", "1-3 months", "3+ months", "Exploring"].map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.timeline ? <p className="text-sm text-red-600">{errors.timeline}</p> : null}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Project brief</Label>
        <Textarea id="message" name="message" placeholder="Tell us what you want to build, improve, or automate." required aria-invalid={Boolean(errors.message)} />
        {errors.message ? <p className="text-sm text-red-600">{errors.message}</p> : null}
      </div>
      {message ? (
        <p className={status === "error" ? "text-sm text-red-600" : "text-sm text-primary"} role="status">
          {message}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : submitLabel}
      </Button>
    </form>
  );
}
