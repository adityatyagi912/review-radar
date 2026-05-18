"use client";

import { useState } from "react";
import ReviewCard from "./review-card";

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

export default function ReviewList({
  reviews,
  locationId,
}: {
  reviews: Review[];
  locationId: string;
}) {
  const [list, setList] = useState(reviews);

  function updateDraft(reviewId: string, newDraft: Partial<Draft>) {
    setList((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? {
              ...r,
              drafts: r.drafts.map((d, i) =>
                i === 0 ? { ...d, ...newDraft } : d
              ),
            }
          : r
      )
    );
  }

  if (list.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
        <p className="text-zinc-500">No reviews yet.</p>
        <p className="mt-1 text-sm text-zinc-400">
          Reviews will appear here once synced from Google.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {list.map((review) => (
        <ReviewCard
          key={review.id}
          review={review}
          locationId={locationId}
          onDraftUpdate={(newDraft) => updateDraft(review.id, newDraft)}
        />
      ))}
    </div>
  );
}
