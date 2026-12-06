import { fallbackFaqs } from "@/content/cms";
import { pickLocalized } from "@/lib/i18n-fields";
import type { FaqRow } from "@/types/database";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type FaqMatch = {
  answer: string;
  faqId: string;
  score: number;
};

function scoreFaq(item: FaqRow, q: string) {
  let score = item.tags.reduce(
    (sum, tag) => (q.includes(tag.toLowerCase()) ? sum + 2 : sum),
    0,
  );

  for (const locale of ["en", "am", "ar"] as const) {
    const question = item.question[locale]?.toLowerCase() ?? "";
    if (!question) continue;
    const words = question
      .split(/[\s،؟?!,.؛:/"']+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 2);
    for (const word of words) {
      if (q.includes(word)) score += 1;
    }
  }

  return score;
}

export function matchFaq(
  question: string,
  locale = "en",
  faqs: FaqRow[] = fallbackFaqs,
): FaqMatch | null {
  const q = question.toLowerCase();
  const scored = faqs
    .map((item) => ({ item, score: scoreFaq(item, q) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score);

  const best = scored[0];
  if (!best || best.score < 2) return null;

  return {
    answer: pickLocalized(best.item.answer, locale),
    faqId: best.item.id,
    score: best.score,
  };
}

/** @deprecated Prefer matchFaq — kept for older callers. */
export function answerFromKnowledge(
  question: string,
  locale = "en",
  faqs: FaqRow[] = fallbackFaqs,
) {
  return matchFaq(question, locale, faqs)?.answer ?? null;
}
