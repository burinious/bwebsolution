import type { StoredLead } from "@/lib/lead-store";

function leadSummary(lead: StoredLead) {
  return Object.entries(lead)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

export async function notifyLead(lead: StoredLead) {
  await Promise.allSettled([sendResendNotification(lead), sendWebhook(lead)]);
}

async function sendResendNotification(lead: StoredLead) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  const from = process.env.RESEND_FROM ?? "B Web Solutions <onboarding@resend.dev>";

  if (!apiKey || !adminEmail) return;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [adminEmail],
      subject: `New ${lead.type} lead from ${lead.name ?? lead.email}`,
      text: leadSummary(lead),
    }),
  });
}

async function sendWebhook(lead: StoredLead) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (!webhookUrl) return;

  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
}
