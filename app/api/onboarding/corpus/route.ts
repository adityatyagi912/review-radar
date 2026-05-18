import { createServiceClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { locationId, content, filename } = await request.json();

  if (!locationId || !content || !filename) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Save the corpus doc
  const { data: doc, error } = await supabase
    .from("corpus_docs")
    .insert({ location_id: locationId, content, filename })
    .select("id")
    .single();

  if (error || !doc) {
    return NextResponse.json({ error: error?.message ?? "Insert failed" }, { status: 500 });
  }

  // Trigger embedding pipeline for this doc
  const embedRes = await fetch(`${new URL(request.url).origin}/api/embeddings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ corpusDocId: doc.id }),
  });

  if (!embedRes.ok) {
    // Embedding failed but doc is saved — not fatal, log and continue
    console.error("Embedding failed for doc", doc.id);
  }

  return NextResponse.json({ success: true });
}
