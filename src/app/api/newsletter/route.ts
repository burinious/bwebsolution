import type { NextRequest } from "next/server";
import { handleLeadRequest } from "@/lib/lead-handler";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  return handleLeadRequest(request, "newsletter");
}
