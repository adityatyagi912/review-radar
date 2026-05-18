import { Button } from "@/components/ui/button";
import { createServerClient } from "@/lib/supabase/client";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <div className="flex flex-col items-center gap-6 rounded-xl border border-zinc-200 bg-white p-10 shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-semibold text-zinc-900">ReviewRadar</h1>
          <p className="text-sm text-zinc-500">Sign in to manage your reviews</p>
        </div>
        <form action="/auth/google" method="GET">
          <Button type="submit" className="w-full">
            Sign in with Google
          </Button>
        </form>
      </div>
    </div>
  );
}
