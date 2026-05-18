import { inngest } from "./client";
import { createServiceClient } from "@/lib/supabase/client";

export const syncReviews = inngest.createFunction(
  { id: "sync-reviews", name: "Sync Reviews from Google" },
  { cron: "0 */6 * * *" }, // runs every 6 hours
  async ({ step }) => {
    const supabase = createServiceClient();

    // Get all locations
    const { data: locations, error } = await supabase
      .from("locations")
      .select("id, google_location_id, business_name");

    if (error || !locations?.length) {
      return { synced: 0 };
    }

    let totalSynced = 0;

    for (const location of locations) {
      // Skip manually-created locations (no real GBP connection yet)
      if (location.google_location_id.startsWith("manual_")) {
        continue;
      }

      const synced = await step.run(`sync-${location.id}`, async () => {
        // TODO: replace with real Google API call in Phase 9
        return 0;
      });

      totalSynced += synced;
    }

    return { synced: totalSynced };
  }
);
