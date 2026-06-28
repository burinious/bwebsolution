"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function ProposalRequestForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    setErrors({});

    const response = await fetch("/api/proposal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries())),
    });
    const result = await response.json();

    if (!response.ok || !result.ok) {
      setStatus("error");
      setMessage(result.message ?? "Please check the form and try again.");
      setErrors(result.errors ?? {});
      return;
    }

    router.push(result.redirectTo ?? "/thank-you?type=proposal");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-lg border border-border bg-white/85 p-6 shadow-xl shadow-emerald-950/5 sm:p-8" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
          {errors.name ? <p className="text-sm text-red-600">{errors.name}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
          {errors.email ? <p className="text-sm text-red-600">{errors.email}</p> : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="business">Business</Label>
          <Input id="business" name="business" required />
          {errors.business ? <p className="text-sm text-red-600">{errors.business}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" required />
          {errors.phone ? <p className="text-sm text-red-600">{errors.phone}</p> : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label>Industry</Label>
          <Select name="industry">
            <SelectTrigger><SelectValue placeholder="Select industry" /></SelectTrigger>
            <SelectContent>
              {["Education", "SME", "Healthcare", "Real Estate", "Finance", "Church/NGO", "Hospitality", "Government/Institution"].map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.industry ? <p className="text-sm text-red-600">{errors.industry}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label>Services required</Label>
          <Select name="servicesRequired">
            <SelectTrigger><SelectValue placeholder="Select services" /></SelectTrigger>
            <SelectContent>
              {["Website", "Web application", "AI automation", "SaaS product", "School OS", "CRM/ERP", "Full digital transformation"].map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.servicesRequired ? <p className="text-sm text-red-600">{errors.servicesRequired}</p> : null}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label>Budget</Label>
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
        <Label htmlFor="goals">Goals</Label>
        <Textarea id="goals" name="goals" placeholder="What should this project improve for the business?" required />
        {errors.goals ? <p className="text-sm text-red-600">{errors.goals}</p> : null}
      </div>
      {message ? <p className="text-sm text-red-600" role="status">{message}</p> : null}
      <Button type="submit" size="lg" disabled={status === "loading"}>{status === "loading" ? "Submitting..." : "Request Proposal"}</Button>
    </form>
  );
}
