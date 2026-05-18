import { NextRequest } from "next/server";
import type { SmartPasteRow } from "@/lib/domain/smart-paste";

export const dynamic = "force-dynamic";

type Draft = {
  id: string;
  batch_id: string;
  raw_text: string;
  parsed_rows: SmartPasteRow[];
  updated_at: string;
};

const drafts = new Map<string, Draft>();

export async function GET(request: NextRequest) {
  const batchId = request.nextUrl.searchParams.get("batch_id");
  const draft = [...drafts.values()].find((item) => item.batch_id === batchId) ?? null;
  return Response.json({ draft });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Omit<Draft, "id" | "updated_at">;
  const draft = {
    ...body,
    id: crypto.randomUUID(),
    updated_at: new Date().toISOString(),
  };
  drafts.set(draft.id, draft);
  return Response.json({ draft }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (id) drafts.delete(id);
  return Response.json({ ok: true });
}
