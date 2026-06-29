import { NextResponse, type NextRequest } from "next/server";
import { hasMongoConfig } from "@/lib/mongodb";
import { listLeads } from "@/lib/lead-store";
import type { LeadType } from "@/lib/lead-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const leadTypes = new Set<LeadType>(["contact", "booking", "proposal", "newsletter"]);

function getAdminToken(request: NextRequest) {
  const authorization = request.headers.get("authorization") ?? "";

  if (authorization.startsWith("Bearer ")) {
    return authorization.slice("Bearer ".length).trim();
  }

  return request.headers.get("x-admin-token") ?? "";
}

export async function GET(request: NextRequest) {
  const configuredToken = process.env.ADMIN_API_TOKEN;

  if (!configuredToken) {
    return NextResponse.json(
      { ok: false, message: "ADMIN_API_TOKEN is not configured." },
      { status: 503 },
    );
  }

  if (getAdminToken(request) !== configuredToken) {
    return NextResponse.json({ ok: false, message: "Unauthorized." }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const requestedType = searchParams.get("type");
  const type = requestedType && leadTypes.has(requestedType as LeadType) ? (requestedType as LeadType) : undefined;
  const limit = Number.parseInt(searchParams.get("limit") ?? "25", 10);
  const leads = await listLeads({ type, limit: Number.isFinite(limit) ? limit : 25 });

  return NextResponse.json({
    ok: true,
    storage: hasMongoConfig() ? "mongodb" : "local",
    count: leads.length,
    leads,
  });
}
