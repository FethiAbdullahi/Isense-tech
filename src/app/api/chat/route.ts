import { generateText } from "ai";
import { matchFaq } from "@/lib/faq";
import { getFaqs } from "@/lib/queries";
import { siteConfig } from "../../../../config/site";

const HANDOFF_COPY = {
  en: "That needs a live agent. I’ll open WhatsApp with your question in English so our desk can help.",
  am: "ይህ የቀጥታ ወኪል ያስፈልገዋል። ጥያቄዎን በእንግሊዝኛ ወደ WhatsApp እከፍታለሁ፤ ዴስካችን ይረዳዎታል።",
  ar: "هذا يحتاج وكيلاً مباشراً. سأفتح واتساب مع سؤالك بالإنجليزية ليتابع مكتبنا.",
} as const;

function localeOf(value: string | undefined): keyof typeof HANDOFF_COPY {
  if (value === "am" || value === "ar") return value;
  return "en";
}

function whatsappWithText(text: string) {
  const url = new URL(siteConfig.whatsappUrl);
  url.searchParams.set("text", text);
  return url.toString();
}

async function toEnglish(message: string, locale: string) {
  const trimmed = message.trim();
  if (!trimmed) return trimmed;
  if (locale === "en") return trimmed;

  if (!process.env.AI_GATEWAY_API_KEY) {
    return trimmed;
  }

  try {
    const result = await generateText({
      model: "openai/gpt-4.1-mini",
      system:
        "You translate visitor support messages for iSense Technologies into clear English. Return ONLY the English translation. Do not answer the question. Keep meaning, names, phone numbers, and product names intact.",
      prompt: `Source language: ${locale}\n\nMessage:\n${trimmed}`,
    });
    const translated = result.text.trim();
    return translated || trimmed;
  } catch {
    return trimmed;
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    message?: string;
    locale?: string;
  } | null;
  const message = body?.message?.trim() ?? "";
  const locale = localeOf(body?.locale);
  if (!message || message.length > 2000) {
    return Response.json({ error: "Invalid message" }, { status: 400 });
  }

  const faqs = await getFaqs();
  const matched = matchFaq(message, locale, faqs);
  if (matched) {
    return Response.json({
      text: matched.answer,
      handoff: false,
    });
  }

  const englishMessage = await toEnglish(message, locale);
  const prefilled = [
    "iSense website chat — live agent request",
    "",
    englishMessage,
  ].join("\n");

  return Response.json({
    text: HANDOFF_COPY[locale],
    handoff: true,
    englishMessage,
    whatsappUrl: whatsappWithText(prefilled),
  });
}
