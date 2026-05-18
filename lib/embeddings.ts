// Split text into overlapping chunks so context isn't lost at boundaries
export function chunkText(text: string, chunkSize = 500, overlap = 50): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    chunks.push(text.slice(start, end));
    start += chunkSize - overlap;
  }

  return chunks;
}

// Search pgvector for the most relevant corpus chunks for a given query
export async function retrieveRelevantChunks(
  locationId: string,
  query: string,
  topK = 3
): Promise<string[]> {
  const { createServiceClient } = await import("@/lib/supabase/client");
  const supabase = createServiceClient();

  const embedding = await embedText(query);

  const { data, error } = await supabase.rpc("match_corpus_chunks", {
    query_embedding: embedding,
    match_location_id: locationId,
    match_count: topK,
  });

  if (error || !data) return [];

  return data.map((row: { content: string }) => row.content);
}

// Get embedding vector for a single piece of text using Google REST API (v1)
export async function embedText(text: string): Promise<number[]> {
  const apiKey = process.env.GOOGLE_AI_API_KEY!;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "models/gemini-embedding-001",
        content: { parts: [{ text }] },
        outputDimensionality: 768,
      }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(JSON.stringify(err));
  }

  const data = await res.json();
  return data.embedding.values;
}
