import { createServiceClient } from "@/lib/supabase/client";
import { chunkText, embedText } from "@/lib/embeddings";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { corpusDocId } = await request.json();

  if (!corpusDocId) {
    return NextResponse.json({ error: "Missing corpusDocId" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Fetch the corpus doc
  const { data: doc, error: docError } = await supabase
    .from("corpus_docs")
    .select("id, location_id, content")
    .eq("id", corpusDocId)
    .single();

  if (docError || !doc) {
    return NextResponse.json({ error: "Doc not found" }, { status: 404 });
  }

  // Delete any existing chunks for this doc (in case of re-embedding)
  await supabase
    .from("corpus_chunks")
    .delete()
    .eq("corpus_doc_id", corpusDocId);

  // Chunk the text
  const chunks = chunkText(doc.content);

  // Embed each chunk and store it
  const inserts = await Promise.all(
    chunks.map(async (chunk) => {
      const embedding = await embedText(chunk);
      return {
        corpus_doc_id: doc.id,
        location_id: doc.location_id,
        content: chunk,
        embedding: JSON.stringify(embedding),
      };
    })
  );

  const { error: insertError } = await supabase
    .from("corpus_chunks")
    .insert(inserts);

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, chunks: inserts.length });
}
