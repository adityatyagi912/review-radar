import { createServiceClient } from "@/lib/supabase/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { draftId, finalText } = await request.json();

  if (!draftId || !finalText) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createServiceClient();

  const { error } = await supabase
    .from("drafts")
    .update({
      draft_text: finalText,
      status: "approved",
    })
    .eq("id", draftId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
