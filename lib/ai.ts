const GEMINI_API_KEY = process.env.GOOGLE_AI_API_KEY!;
const GEMINI_MODEL = "gemini-2.5-flash";

async function callGemini(prompt: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(JSON.stringify(err));
  }

  const data = await res.json();
  return data.candidates[0].content.parts[0].text.trim();
}

export async function classifyReview(comment: string): Promise<string> {
  const prompt = `Classify this customer review into exactly one of these categories: praise, complaint, question, urgent, spam.

Review: "${comment}"

Rules:
- urgent = safety issue, health concern, or very angry customer threatening legal action
- spam = fake, promotional, or irrelevant content
- complaint = negative experience but not urgent
- question = asking about hours, pricing, services, etc.
- praise = positive experience

Respond with only the single word category, lowercase.`;

  const result = await callGemini(prompt);
  const valid = ["praise", "complaint", "question", "urgent", "spam"];
  const cleaned = result.toLowerCase().trim();
  return valid.includes(cleaned) ? cleaned : "praise";
}

export async function draftReply(
  reviewerName: string,
  comment: string,
  starRating: number,
  classification: string,
  corpusChunks: string[]
): Promise<{ draft: string; confidence: number }> {
  const context = corpusChunks.length
    ? `\n\nBusiness information to reference:\n${corpusChunks.join("\n\n")}`
    : "";

  const prompt = `You are a helpful assistant writing a reply to a customer review on behalf of a local business owner.

Review details:
- Reviewer: ${reviewerName}
- Star rating: ${starRating}/5
- Classification: ${classification}
- Review: "${comment}"
${context}

Write a warm, professional, personalized reply. Keep it 2-4 sentences. Use the business information above if relevant. Do not start with "Dear" or "Hello". Do not be generic.

After the reply, on a new line write: CONFIDENCE: [0.0-1.0]
Where 1.0 = very confident this reply is great, 0.0 = very uncertain.`;

  const result = await callGemini(prompt);

  // Split reply from confidence score
  const lines = result.split("\n");
  const confidenceLine = lines.find((l) => l.startsWith("CONFIDENCE:"));
  const confidence = confidenceLine
    ? parseFloat(confidenceLine.replace("CONFIDENCE:", "").trim())
    : 0.8;
  const draft = lines
    .filter((l) => !l.startsWith("CONFIDENCE:"))
    .join("\n")
    .trim();

  return { draft, confidence: isNaN(confidence) ? 0.8 : confidence };
}
