import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import type { LeadPayload, LeadType } from "@/lib/lead-validation";
import { getMongoDb, hasMongoConfig } from "@/lib/mongodb";

export type StoredLead = LeadPayload & {
  id: string;
  type: LeadType;
  createdAt: string;
  source: string;
};

export async function storeLead(lead: LeadPayload, type: LeadType, source: string) {
  const record: StoredLead = {
    ...lead,
    id: crypto.randomUUID(),
    type,
    createdAt: new Date().toISOString(),
    source,
  };

  if (hasMongoConfig()) {
    const db = await getMongoDb();
    const collection = db.collection<StoredLead>(process.env.MONGODB_LEADS_COLLECTION ?? "leads");
    await collection.insertOne(record);
    return record;
  }

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "leads.jsonl"), `${JSON.stringify(record)}\n`, "utf8");

  return record;
}
