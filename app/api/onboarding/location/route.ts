import { createServiceClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { businessName, userId } = await request.json();

  if (!businessName || !userId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createServiceClient();

  const { data, error } = await supabase
    .from("locations")
    .insert({
      user_id: userId,
      google_location_id: `manual_${userId}`,
      business_name: businessName,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ locationId: data.id });
}
