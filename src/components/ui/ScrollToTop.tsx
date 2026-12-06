"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Ajax-style circular scroll-up control. */
export function ScrollToTop() {
  const a11y = useTranslations("a11y");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={a11y("scrollTop")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-5 start-5 z-40 flex size-11 items-center justify-center rounded-full border border-border bg-panel text-foreground shadow-[var(--shadow)] transition-all duration-300 hover:border-accent hover:text-accent md:bottom-6 md:start-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ChevronUp className="size-5" strokeWidth={2.25} />
    </button>
  );
}
