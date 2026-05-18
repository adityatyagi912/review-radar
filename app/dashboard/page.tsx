import { createServerClient } from "@/lib/supabase/client";
import { redirect } from "next/navigation";
import ReviewList from "./review-list";

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: location } = await supabase
    .from("locations")
    .select("id, business_name")
    .eq("user_id", user.id)
    .single();

  if (!location) redirect("/onboarding");

  // Fetch reviews with their drafts
  const { data: reviews } = await supabase
    .from("reviews")
    .select(`
      id,
      reviewer_name,
      star_rating,
      comment,
      review_time,
      reply_state,
      drafts (
        id,
        classification,
        draft_text,
        confidence,
        status
      )
    `)
    .eq("location_id", location.id)
    .order("review_time", { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">ReviewRadar</h1>
            <p className="text-sm text-zinc-500">{location.business_name}</p>
          </div>
          <span className="text-sm text-zinc-400">{user.email}</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-zinc-900">Reviews</h2>
          <p className="text-sm text-zinc-500">
            {reviews?.length ?? 0} review{reviews?.length !== 1 ? "s" : ""} · approve or edit AI drafts before posting
          </p>
        </div>

        <ReviewList reviews={reviews ?? []} locationId={location.id} />
      </main>
    </div>
  );
}
