import { createServiceClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { locationId, reviewerName, starRating, comment } = await request.json();

  if (!locationId || !starRating || !comment) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createServiceClient();

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      location_id: locationId,
      google_review_id: `mock_${Date.now()}`,
      reviewer_name: reviewerName ?? "Anonymous",
      star_rating: starRating,
      comment,
      review_time: new Date().toISOString(),
      reply_state: "NONE",
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reviewId: data.id });
}
