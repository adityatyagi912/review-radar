import { createServerClient } from "@/lib/supabase/client";
import { redirect } from "next/navigation";
import OnboardingForm from "./onboarding-form";

export default async function OnboardingPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // If user already has a location, skip onboarding
  const { data: location } = await supabase
    .from("locations")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (location) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <OnboardingForm userId={user.id} />
    </div>
  );
}
