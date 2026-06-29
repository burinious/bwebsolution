import { mkdir, appendFile, readFile } from "node:fs/promises";
import path from "node:path";
import type { Collection } from "mongodb";
import type { LeadPayload, LeadType } from "@/lib/lead-validation";
import { getMongoDb, hasMongoConfig } from "@/lib/mongodb";

export type StoredLead = LeadPayload & {
  id: string;
  type: LeadType;
  createdAt: string;
  source: string;
};

type LeadListOptions = {
  type?: LeadType;
  limit?: number;
};

let leadIndexesPromise: Promise<void> | null = null;

function getLeadFilePath() {
  return path.join(process.cwd(), ".data", "leads.jsonl");
}

async function getLeadCollection() {
  const db = await getMongoDb();
  const collection = db.collection<StoredLead>(process.env.MONGODB_LEADS_COLLECTION ?? "leads");

  if (!leadIndexesPromise) {
    leadIndexesPromise = ensureLeadIndexes(collection);
  }

  await leadIndexesPromise;
  return collection;
}

async function ensureLeadIndexes(collection: Collection<StoredLead>) {
  await collection.createIndexes([
    { key: { id: 1 }, name: "lead_id_unique", unique: true },
    { key: { createdAt: -1 }, name: "created_at_desc" },
    { key: { type: 1, createdAt: -1 }, name: "type_created_at_desc" },
    { key: { email: 1, createdAt: -1 }, name: "email_created_at_desc" },
  ]);
}

export async function storeLead(lead: LeadPayload, type: LeadType, source: string) {
  const record: StoredLead = {
    ...lead,
    id: crypto.randomUUID(),
    type,
    createdAt: new Date().toISOString(),
    source,
  };

  if (hasMongoConfig()) {
    const collection = await getLeadCollection();
    await collection.insertOne(record);
    return record;
  }

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(getLeadFilePath(), `${JSON.stringify(record)}\n`, "utf8");

  return record;
}

export async function listLeads({ type, limit = 25 }: LeadListOptions = {}) {
  const safeLimit = Math.min(Math.max(limit, 1), 100);

  if (hasMongoConfig()) {
    const collection = await getLeadCollection();
    return collection
      .find(type ? { type } : {})
      .project<{ _id?: never } & StoredLead>({ _id: 0 })
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .toArray();
  }

  try {
    const file = await readFile(getLeadFilePath(), "utf8");
    return file
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as StoredLead)
      .filter((lead) => (type ? lead.type === type : true))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, safeLimit);
  } catch {
    return [];
  }
}
