import { createServiceClient } from "@/lib/supabase/client";
import { classifyReview, draftReply } from "@/lib/ai";
import { retrieveRelevantChunks } from "@/lib/embeddings";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { reviewId } = await request.json();

  if (!reviewId) {
    return NextResponse.json({ error: "Missing reviewId" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Fetch the review
  const { data: review, error: reviewError } = await supabase
    .from("reviews")
    .select("id, location_id, reviewer_name, star_rating, comment")
    .eq("id", reviewId)
    .single();

  if (reviewError || !review) {
    return NextResponse.json({ error: "Review not found" }, { status: 404 });
  }

  // Step 1: Classify
  const classification = await classifyReview(review.comment);

  // Step 2: Retrieve relevant corpus chunks (RAG)
  const chunks = await retrieveRelevantChunks(
    review.location_id,
    review.comment
  );

  // Step 3: Draft reply
  const { draft, confidence } = await draftReply(
    review.reviewer_name ?? "Customer",
    review.comment,
    review.star_rating,
    classification,
    chunks
  );

  // Step 4: Save draft to database
  const { data: savedDraft, error: draftError } = await supabase
    .from("drafts")
    .insert({
      review_id: review.id,
      classification,
      draft_text: draft,
      confidence,
      status: "pending",
    })
    .select("id")
    .single();

  if (draftError) {
    return NextResponse.json({ error: draftError.message }, { status: 500 });
  }

  return NextResponse.json({
    draftId: savedDraft.id,
    classification,
    confidence,
    draft,
  });
}
