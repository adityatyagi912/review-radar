"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

type Draft = {
  id: string;
  classification: string;
  draft_text: string;
  confidence: number;
  status: string;
};

type Review = {
  id: string;
  reviewer_name: string;
  star_rating: number;
  comment: string;
  review_time: string;
  reply_state: string;
  drafts: Draft[];
};

const classificationColors: Record<string, string> = {
  praise: "bg-green-100 text-green-700",
  complaint: "bg-red-100 text-red-700",
  question: "bg-blue-100 text-blue-700",
  urgent: "bg-orange-100 text-orange-700",
  spam: "bg-zinc-100 text-zinc-500",
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-sm">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "text-yellow-400" : "text-zinc-200"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function ReviewCard({
  review,
  locationId,
  onDraftUpdate,
}: {
  review: Review;
  locationId: string;
  onDraftUpdate: (draft: Partial<Draft>) => void;
}) {
  const draft = review.drafts?.[0];
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(draft?.draft_text ?? "");
  const [loading, setLoading] = useState<"approve" | "regenerate" | null>(null);
  const [status, setStatus] = useState(draft?.status ?? "pending");

  async function handleRegenerate() {
    setLoading("regenerate");
    const res = await fetch("/api/agent/process-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewId: review.id }),
    });
    const data = await res.json();
    if (res.ok) {
      onDraftUpdate({ draft_text: data.draft, confidence: data.confidence });
      setEditText(data.draft);
    }
    setLoading(null);
  }

  async function handleApprove() {
    setLoading("approve");
    const res = await fetch("/api/drafts/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        draftId: draft?.id,
        finalText: editing ? editText : draft?.draft_text,
      }),
    });
    if (res.ok) {
      setStatus("approved");
      setEditing(false);
      onDraftUpdate({ status: "approved" });
    }
    setLoading(null);
  }

  return (
    <Card className="p-6 flex flex-col gap-4">
      {/* Review header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-medium text-zinc-900">
              {review.reviewer_name}
            </span>
            <Stars rating={review.star_rating} />
          </div>
          <p className="text-sm text-zinc-600">{review.comment}</p>
        </div>
        {draft && (
          <Badge className={classificationColors[draft.classification]}>
            {draft.classification}
          </Badge>
        )}
      </div>

      {draft ? (
        <>
          <Separator />

          {/* Draft reply */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
                AI Draft
              </span>
              <span className="text-xs text-zinc-400">
                Confidence: {Math.round(draft.confidence * 100)}%
              </span>
            </div>

            {editing ? (
              <Textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="min-h-24 text-sm"
              />
            ) : (
              <p className="text-sm text-zinc-700 bg-zinc-50 rounded-lg p-3">
                {draft.draft_text}
              </p>
            )}
          </div>

          {/* Actions */}
          {status === "approved" ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-green-600 font-medium">✓ Approved</span>
              <span className="text-xs text-zinc-400">
                {review.reply_state === "PENDING" && "· Pending Google moderation"}
                {review.reply_state === "APPROVED" && "· Posted on Google"}
                {review.reply_state === "REJECTED" && "· Rejected by Google"}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleApprove}
                disabled={loading !== null}
              >
                {loading === "approve" ? "Approving..." : "Approve"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setEditing(!editing)}
                disabled={loading !== null}
              >
                {editing ? "Cancel" : "Edit"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleRegenerate}
                disabled={loading !== null}
              >
                {loading === "regenerate" ? "Regenerating..." : "Regenerate"}
              </Button>
            </div>
          )}
        </>
      ) : (
        <Button
          size="sm"
          variant="outline"
          onClick={handleRegenerate}
          disabled={loading !== null}
        >
          {loading === "regenerate" ? "Generating..." : "Generate draft"}
        </Button>
      )}
    </Card>
  );
}
