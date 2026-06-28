import { NextResponse, type NextRequest } from "next/server";
import { notifyLead } from "@/lib/lead-notifications";
import { storeLead } from "@/lib/lead-store";
import { normalizeLead, validateLead, type LeadType } from "@/lib/lead-validation";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientKey(request: NextRequest, type: LeadType) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  return `${type}:${ip}`;
}

export async function handleLeadRequest(request: NextRequest, type: LeadType) {
  const rate = checkRateLimit(getClientKey(request, type), type === "newsletter" ? 8 : 4, 60_000);

  if (!rate.allowed) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again in a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const lead = normalizeLead(body, type);
  const errors = validateLead(lead, type);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const stored = await storeLead(lead, type, request.headers.get("referer") ?? "direct");
  await notifyLead(stored);

  return NextResponse.json({
    ok: true,
    id: stored.id,
    redirectTo: type === "newsletter" ? undefined : `/thank-you?type=${type}&id=${stored.id}`,
  });
}
