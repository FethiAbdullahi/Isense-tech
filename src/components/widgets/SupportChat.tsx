"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import {
  Aperture,
  ArrowUpRight,
  ChevronRight,
  MapPinned,
  MessageSquare,
  Package,
  Phone,
  Send,
  Shield,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { siteConfig } from "../../../config/site";
import type { AppLocale } from "@/i18n/routing";

type Turn = {
  role: "user" | "assistant";
  content: string;
  href?: string;
  hrefLabel?: string;
  whatsappUrl?: string;
  whatsappLabel?: string;
};
type Step = "language" | "chat";
type FaqId = "solutions" | "products" | "coverage" | "contacts";

const LANGS: { code: AppLocale; label: string; native: string }[] = [
  { code: "en", label: "English", native: "EN" },
  { code: "am", label: "አማርኛ", native: "አማ" },
  { code: "ar", label: "العربية", native: "عر" },
];

const copy = {
  en: {
    open: "Open support chat",
    close: "Close",
    camLabel: "CAM 07 · SUPPORT DESK",
    online: "Live · Addis Ababa",
    langTitle: "Choose your language",
    langLead: "We’ll answer in the language you pick.",
    continue: "Continue",
    greeting: "How can I help you today?",
    greetingLead: "Tap a topic below, or type your own question.",
    topics: "Quick topics",
    faq: {
      solutions: "Our solutions",
      products: "Our products",
      coverage: "Coverage planner",
      contacts: "Contact us",
    },
    answers: {
      solutions:
        "We design and commission security for homes, offices, factories, and campuses — survey, camera mix, access, and alerts from one Addis Ababa team.",
      products:
        "Ajax Systems (hubs, detectors, cameras, fire), Suprema access & attendance, CEIA metal detection, Sunell IP video, and Unif1ed HRM — browse the product catalog by brand.",
      coverage:
        "Use the coverage planner to place cameras on a floor plan, check field of view, and send a layout to our team.",
      contacts: `Call ${siteConfig.phoneDisplay}, email ${siteConfig.email}, or visit ${siteConfig.address}. Hours: ${siteConfig.hours.weekdays}; ${siteConfig.hours.saturday}.`,
    },
    openPage: {
      solutions: "Open solutions",
      products: "Browse products",
      coverage: "Design coverage",
      contacts: "Contact page",
    },
    placeholder: "Type a message…",
    send: "Send",
    continueWhatsApp: "Continue on WhatsApp",
    openWhatsApp: "Open WhatsApp live agent",
    fallback:
      "That needs a live agent. Continue on WhatsApp and our desk will help.",
    changeLang: "Change language",
    moreTopics: "More topics",
    backToTopics: "Back to topics",
  },
  am: {
    open: "የድጋፍ ውይይት ክፈት",
    close: "ዝጋ",
    camLabel: "CAM 07 · የድጋፍ ዴስክ",
    online: "ቀጥታ · አዲስ አበባ",
    langTitle: "ቋንቋዎን ይምረጡ",
    langLead: "በመረጡት ቋንቋ እንመልሳለን።",
    continue: "ቀጥል",
    greeting: "ዛሬ እንዴት ልረዳዎ?",
    greetingLead: "ከታች ያለውን ርዕስ ይንኩ፣ ወይም ጥያቄዎን ይጻፉ።",
    topics: "ፈጣን ርዕሶች",
    faq: {
      solutions: "መፍትሄዎቻችን",
      products: "ምርቶቻችን",
      coverage: "የሽፋን እቅድ",
      contacts: "ያግኙን",
    },
    answers: {
      solutions:
        "ለቤት፣ ቢሮ፣ ፋብሪካ እና ካምፓስ ደህንነት እንቀርፃለን እና እናስጀምራለን — ከአዲስ አበባ ቡድናችን ዳሰሳ፣ የካሜራ ድብልቅ፣ መዳረሻ እና ማንቂያ።",
      products:
        "IP CCTV (ዶም፣ ቡሌት፣ PTZ፣ NVR)፣ መዳረሻ ቁጥጥር፣ ሰዓት መቁጠሪያ፣ ወረራ ማንቂያ፣ ብረት መፈለጊያ፣ የእሳት ማንቂያ እና Unif1ed HRM።",
      coverage:
        "ካሜራዎችን በወለል እቅድ ላይ ለማስቀመጥ፣ የእይታ መስክ ለመፈተሽ እና ለቡድናችን ለመላክ የሽፋን እቅዱን ይጠቀሙ።",
      contacts: `ይደውሉ ${siteConfig.phoneDisplay}፣ ኢሜይል ${siteConfig.email}፣ ወይም ይጎብኙ ${siteConfig.address}። ሰዓታት፦ ${siteConfig.hours.weekdays}፤ ${siteConfig.hours.saturday}።`,
    },
    openPage: {
      solutions: "መፍትሄዎችን ክፈት",
      products: "ምርቶችን ይመልከቱ",
      coverage: "ሽፋን ይንደፉ",
      contacts: "የእውቂያ ገጽ",
    },
    placeholder: "መልዕክት ይጻፉ…",
    send: "ላክ",
    continueWhatsApp: "በWhatsApp ይቀጥሉ",
    openWhatsApp: "የWhatsApp ቀጥታ ወኪል ክፈት",
    fallback:
      "ይህ የቀጥታ ወኪል ያስፈልገዋል። በWhatsApp ይቀጥሉ፤ ዴስካችን ይረዳዎታል።",
    changeLang: "ቋንቋ ቀይር",
    moreTopics: "ተጨማሪ ርዕሶች",
    backToTopics: "ወደ ርዕሶች ተመለስ",
  },
  ar: {
    open: "فتح دردشة الدعم",
    close: "إغلاق",
    camLabel: "CAM 07 · مكتب الدعم",
    online: "مباشر · أديس أبابا",
    langTitle: "اختر لغتك",
    langLead: "سنرد باللغة التي تختارها.",
    continue: "متابعة",
    greeting: "كيف يمكنني مساعدتك اليوم؟",
    greetingLead: "اضغط موضوعًا أدناه، أو اكتب سؤالك.",
    topics: "مواضيع سريعة",
    faq: {
      solutions: "حلولنا",
      products: "منتجاتنا",
      coverage: "مخطط التغطية",
      contacts: "تواصل معنا",
    },
    answers: {
      solutions:
        "نصمّم ونشغّل أنظمة الأمن للمنازل والمكاتب والمصانع والحرم الجامعي — مسح الموقع، مزيج الكاميرات، التحكم بالدخول والتنبيهات من فريقنا في أديس أبابا.",
      products:
        "كاميرات IP (قبة، رصاصة، PTZ، NVR)، التحكم بالدخول، الحضور، الإنذار ضد التسلل، كشف المعادن، إنذار الحريق، ومنصة Unif1ed HRM.",
      coverage:
        "استخدم مخطط التغطية لوضع الكاميرات على مخطط الأرضية وفحص مجال الرؤية وإرسال التخطيط لفريقنا.",
      contacts: `اتصل ${siteConfig.phoneDisplay} أو راسل ${siteConfig.email} أو زر ${siteConfig.address}. الساعات: ${siteConfig.hours.weekdays}؛ ${siteConfig.hours.saturday}.`,
    },
    openPage: {
      solutions: "افتح الحلول",
      products: "تصفح المنتجات",
      coverage: "صمّم التغطية",
      contacts: "صفحة الاتصال",
    },
    placeholder: "اكتب رسالة…",
    send: "إرسال",
    continueWhatsApp: "تابع على واتساب",
    openWhatsApp: "افتح وكيل واتساب المباشر",
    fallback:
      "هذا يحتاج وكيلاً مباشراً. تابع على واتساب وسيتولى مكتبنا المساعدة.",
    changeLang: "تغيير اللغة",
    moreTopics: "مواضيع أخرى",
    backToTopics: "العودة إلى المواضيع",
  },
} as const;

const FAQ_META: Record<
  FaqId,
  { href: string; icon: typeof Shield }
> = {
  solutions: { href: "/solutions", icon: Shield },
  products: { href: "/products", icon: Package },
  coverage: { href: "/coverage", icon: MapPinned },
  contacts: { href: "/contact", icon: Phone },
};

const FAQ_ORDER: FaqId[] = ["solutions", "products", "coverage", "contacts"];

const CHAT_STATE_KEY = "isense-support-chat";

export function SupportChat({ whatsappUrl }: { whatsappUrl?: string }) {
  const siteLocale = useLocale() as AppLocale;
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("language");
  const [picked, setPicked] = useState<AppLocale>(siteLocale);
  // Chat language is local to this widget — never changes the site locale.
  const [chatLocale, setChatLocale] = useState<AppLocale>(siteLocale);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([]);
  const [showTopics, setShowTopics] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const wa = whatsappUrl || siteConfig.whatsappUrl;
  const t = copy[chatLocale];
  const siteT = copy[siteLocale];
  const rtl = chatLocale === "ar";

  useEffect(() => {
    try {
      // Clear legacy dismiss flag so refreshes always auto-open again.
      sessionStorage.removeItem("isense-chat-dismissed");
      const raw = sessionStorage.getItem(CHAT_STATE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { chatLocale?: AppLocale };
        // Remember preferred language for the radio default only —
        // every open still starts on the language step, then topics.
        if (saved.chatLocale && copy[saved.chatLocale]) {
          setChatLocale(saved.chatLocale);
          setPicked(saved.chatLocale);
        }
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Auto-pop on every page load / refresh. Closing only hides it for this visit.
  useEffect(() => {
    if (!hydrated) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 400 : 1400;
    const timer = window.setTimeout(() => setOpen(true), delay);
    return () => window.clearTimeout(timer);
  }, [hydrated]);

  function closeChat() {
    setOpen(false);
  }

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(
        CHAT_STATE_KEY,
        JSON.stringify({ chatLocale }),
      );
    } catch {
      // ignore
    }
  }, [chatLocale, hydrated]);

  useEffect(() => {
    if (!open) return;
    scrollerRef.current?.scrollTo({
      top: scrollerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open, step, showTopics]);

  const topics = useMemo(
    () =>
      FAQ_ORDER.map((id) => ({
        id,
        label: t.faq[id],
        ...FAQ_META[id],
      })),
    [t],
  );

  function resetToLanguage() {
    setStep("language");
    setMessages([]);
    setShowTopics(true);
    setInput("");
  }

  function startChat(locale: AppLocale) {
    setChatLocale(locale);
    setStep("chat");
    setMessages([]);
    setShowTopics(true);
  }

  function askFaq(id: FaqId) {
    const question = t.faq[id];
    const answer = t.answers[id];
    setShowTopics(false);
    setMessages((current) => [
      ...current,
      { role: "user", content: question },
      {
        role: "assistant",
        content: answer,
        href: FAQ_META[id].href,
        hrefLabel: t.openPage[id],
      },
    ]);
  }

  async function sendText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setInput("");
    setShowTopics(false);
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, locale: chatLocale }),
      });
      const data = (await response.json()) as {
        text?: string;
        handoff?: boolean;
        whatsappUrl?: string;
      };
      const handoffUrl = data.whatsappUrl || wa;
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.text ?? t.fallback,
          ...(data.handoff
            ? { whatsappUrl: handoffUrl, whatsappLabel: t.openWhatsApp }
            : {}),
        },
      ]);
      if (data.handoff && data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } finally {
      setBusy(false);
    }
  }

  function revealTopics() {
    setShowTopics(true);
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => {
          setStep("language");
          setMessages([]);
          setShowTopics(true);
          setInput("");
          setBusy(false);
          setPicked(chatLocale);
          setOpen(true);
        }}
        className="group fixed bottom-5 end-5 z-40 flex size-12 items-center justify-center rounded-sm border border-border bg-panel text-accent shadow-[var(--shadow)]"
        aria-label={siteT.open}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="pointer-events-none absolute inset-0 border border-accent/30" />
        <Aperture className="relative size-5" aria-hidden />
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.camLabel}
            dir={rtl ? "rtl" : "ltr"}
            lang={chatLocale}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed bottom-[4.75rem] end-5 z-50 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23.5rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-sm border border-border bg-panel text-foreground shadow-[var(--shadow)]",
              chatLocale === "am" &&
                "[font-family:var(--font-noto-ethiopic),sans-serif]",
              chatLocale === "ar" &&
                "[font-family:var(--font-noto-arabic),sans-serif]",
            )}
          >
            <header className="relative z-10 flex items-start justify-between gap-3 border-b border-border px-4 py-3.5">
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                  <span className="inline-flex size-1.5 rounded-full bg-accent" />
                  {t.camLabel}
                </p>
                <p className="mt-1 truncate font-display text-sm font-semibold text-foreground">
                  iSense Support
                </p>
                <p className="text-[11px] text-text-secondary">{t.online}</p>
              </div>
              <button
                type="button"
                onClick={closeChat}
                className="rounded-sm border border-border bg-background p-2 text-text-secondary transition hover:border-accent/50 hover:text-accent"
                aria-label={t.close}
              >
                <X className="size-4" />
              </button>
            </header>

            <div
              ref={scrollerRef}
              className="relative z-10 min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {step === "language" ? (
                <div className="space-y-4">
                  <div className="rounded-sm border border-border bg-background/60 p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-sm border border-border bg-panel text-accent">
                        <Aperture className="size-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {t.langTitle}
                        </p>
                        <p className="text-xs text-text-secondary">{t.langLead}</p>
                      </div>
                    </div>

                    <fieldset className="space-y-2">
                      <legend className="sr-only">{t.langTitle}</legend>
                      {LANGS.map((lang) => {
                        const selected = picked === lang.code;
                        return (
                          <label
                            key={lang.code}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-sm border px-3 py-3 transition",
                              selected
                                ? "border-accent bg-accent/10"
                                : "border-border bg-panel hover:border-accent/40",
                              lang.code === "am" &&
                                "[font-family:var(--font-noto-ethiopic),sans-serif]",
                              lang.code === "ar" &&
                                "[font-family:var(--font-noto-arabic),sans-serif]",
                            )}
                          >
                            <span
                              className={cn(
                                "relative flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                                selected ? "border-accent" : "border-border",
                              )}
                              aria-hidden
                            >
                              {selected ? (
                                <span className="size-2.5 rounded-full bg-accent" />
                              ) : null}
                            </span>
                            <input
                              type="radio"
                              name="chat-language"
                              value={lang.code}
                              checked={selected}
                              onChange={() => setPicked(lang.code)}
                              className="sr-only"
                            />
                            <span className="flex-1 text-sm font-medium text-foreground">
                              {lang.label}
                            </span>
                            <span className="rounded-sm bg-background px-2 py-0.5 font-mono text-[10px] tracking-wider text-text-secondary">
                              {lang.native}
                            </span>
                          </label>
                        );
                      })}
                    </fieldset>
                  </div>

                  <button
                    type="button"
                    onClick={() => startChat(picked)}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-4 py-3 text-sm font-semibold text-on-accent transition hover:brightness-105"
                  >
                    {t.continue}
                    <ChevronRight className={cn("size-4", rtl && "rotate-180")} />
                  </button>
                </div>
              ) : (
                <>
                  {messages.length === 0 ? (
                    <div className="rounded-sm border border-border bg-background/50 p-3.5">
                      <p className="text-sm font-semibold text-foreground">
                        {t.greeting}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {t.greetingLead}
                      </p>
                    </div>
                  ) : null}

                  {messages.map((message, index) => (
                    <div
                      key={`${message.role}-${index}`}
                      className={cn(
                        "max-w-[92%] rounded-sm px-3.5 py-2.5 text-sm leading-relaxed",
                        message.role === "user"
                          ? "ms-auto bg-accent/15 text-foreground"
                          : "border border-border bg-background text-text-secondary",
                      )}
                    >
                      <p>{message.content}</p>
                      {message.href && message.hrefLabel ? (
                        <Link
                          href={message.href}
                          onClick={closeChat}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:brightness-110"
                        >
                          {message.hrefLabel}
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      ) : null}
                      {message.whatsappUrl && message.whatsappLabel ? (
                        <a
                          href={message.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-2 text-xs font-semibold text-on-accent hover:brightness-105"
                        >
                          <MessageSquare className="size-3.5" />
                          {message.whatsappLabel}
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  ))}

                  {!showTopics && messages.length > 0 ? (
                    <button
                      type="button"
                      onClick={revealTopics}
                      className="mx-auto flex items-center gap-1.5 rounded-sm border border-border bg-panel px-3.5 py-2 text-xs font-semibold text-foreground transition hover:border-accent/50 hover:text-accent"
                    >
                      {t.backToTopics}
                      <ChevronRight
                        className={cn("size-3.5", rtl && "rotate-180")}
                      />
                    </button>
                  ) : null}

                  {showTopics ? (
                    <div className="space-y-2 pt-1">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                        {messages.length > 0 ? t.moreTopics : t.topics}
                      </p>
                      <div className="grid gap-2">
                        {topics.map((topic) => {
                          const Icon = topic.icon;
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => askFaq(topic.id)}
                              className="group flex items-center gap-3 rounded-sm border border-border bg-background/40 px-3 py-2.5 text-start transition hover:border-accent/45 hover:bg-panel"
                            >
                              <span className="inline-flex size-9 items-center justify-center rounded-sm border border-border bg-panel text-accent">
                                <Icon className="size-4" />
                              </span>
                              <span className="flex-1 text-sm font-medium text-foreground">
                                {topic.label}
                              </span>
                              <ChevronRight
                                className={cn(
                                  "size-4 text-text-secondary transition group-hover:text-accent",
                                  rtl && "rotate-180",
                                )}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </>
              )}
            </div>

            {step === "chat" ? (
              <div className="relative z-10 space-y-2 border-t border-border bg-background/40 px-3 py-3">
                <div className="flex items-center justify-between gap-2 px-1">
                  <button
                    type="button"
                    onClick={resetToLanguage}
                    className="text-[11px] font-medium text-text-secondary transition hover:text-accent"
                  >
                    {t.changeLang}
                  </button>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:brightness-110"
                  >
                    <MessageSquare className="size-3" />
                    {t.continueWhatsApp}
                  </a>
                </div>
                <form
                  className="flex gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void sendText(input);
                  }}
                >
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder={t.placeholder}
                    className="flex-1 rounded-sm border border-border bg-panel px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-text-secondary focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex size-11 items-center justify-center rounded-sm bg-accent text-on-accent disabled:opacity-50"
                    aria-label={t.send}
                  >
                    <Send className="size-4" />
                  </button>
                </form>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
