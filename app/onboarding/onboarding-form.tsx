"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";

export default function OnboardingForm({ userId }: { userId: string }) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState("");
  const [locationId, setLocationId] = useState<string | null>(null);
  const [corpusText, setCorpusText] = useState("");
  const [filename, setFilename] = useState("brand-voice.txt");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLocationSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/onboarding/location", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ businessName, userId }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Something went wrong");
      setLoading(false);
      return;
    }

    setLocationId(data.locationId);
    setStep(2);
    setLoading(false);
  }

  async function handleCorpusSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/onboarding/corpus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locationId, content: corpusText, filename }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Something went wrong");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <Card className="w-full max-w-lg p-8 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-zinc-900">
            {step === 1 ? "Set up your business" : "Add your brand voice"}
          </h1>
          <span className="text-sm text-zinc-400">Step {step} of 2</span>
        </div>
        <Progress value={step === 1 ? 50 : 100} className="h-1.5" />
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {step === 1 && (
        <form onSubmit={handleLocationSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="businessName">Business name</Label>
            <Input
              id="businessName"
              placeholder="e.g. Aditya's Coffee Shop"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />
            <p className="text-xs text-zinc-400">
              This is the business ReviewRadar will manage reviews for.
            </p>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Continue"}
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleCorpusSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="filename">Document name</Label>
            <Input
              id="filename"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              placeholder="e.g. faq.txt"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="corpus">Paste your content</Label>
            <Textarea
              id="corpus"
              placeholder="Paste your FAQs, refund policy, brand voice notes, or anything else you want the AI to know about your business..."
              value={corpusText}
              onChange={(e) => setCorpusText(e.target.value)}
              className="min-h-48"
              required
            />
            <p className="text-xs text-zinc-400">
              The AI will use this to write replies that sound like you.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard")}
              disabled={loading}
            >
              Skip for now
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Saving..." : "Finish setup"}
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
