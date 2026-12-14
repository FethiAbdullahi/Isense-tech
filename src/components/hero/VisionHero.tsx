"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { siteConfig } from "../../../config/site";
import { cn } from "@/lib/utils";

const HERO_IMAGE = "/media/hero-dome-cinematic.jpg";

const STATS = [
  { value: "15+", key: "years" as const },
  { value: "1150+", key: "projects" as const },
  { value: "600+", key: "customers" as const },
] as const;

export function VisionHero() {
  const t = useTranslations("hero");
  const stats = useTranslations("stats");
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const reduced = Boolean(useReducedMotion());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      className={cn(
        "relative isolate min-h-[100svh] overflow-hidden transition-colors duration-500",
        isDark ? "bg-[#070809] text-white" : "bg-[#eef1f4] text-[#121417]",
      )}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={reduced ? false : { scale: 1.08 }}
        animate={{ scale: ready ? 1 : 1.08 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className={cn(
            "object-cover transition-[filter,object-position] duration-500",
            "object-[70%_40%] sm:object-[76%_42%] lg:object-[82%_40%] xl:object-[88%_38%] 2xl:object-[90%_36%]",
            isDark
              ? "brightness-[0.92] contrast-[1.05]"
              : "brightness-[1.12] contrast-[1.02] saturate-[0.92]",
          )}
        />
      </motion.div>

      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          isDark
            ? "bg-[linear-gradient(180deg,rgba(5,6,8,0.5)_0%,rgba(5,6,8,0.28)_42%,rgba(5,6,8,0.82)_100%)] lg:bg-[linear-gradient(100deg,rgba(5,6,8,0.93)_0%,rgba(5,6,8,0.78)_24%,rgba(5,6,8,0.28)_52%,rgba(5,6,8,0.06)_100%)]"
            : "bg-[linear-gradient(180deg,rgba(238,241,244,0.7)_0%,rgba(238,241,244,0.4)_42%,rgba(238,241,244,0.9)_100%)] lg:bg-[linear-gradient(100deg,rgba(238,241,244,0.97)_0%,rgba(238,241,244,0.88)_26%,rgba(238,241,244,0.28)_54%,rgba(238,241,244,0.05)_100%)]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-[46%] lg:h-[34%]",
          isDark
            ? "bg-gradient-to-t from-[#070809] via-[#070809]/65 to-transparent"
            : "bg-gradient-to-t from-[#eef1f4] via-[#eef1f4]/7 to-transparent",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-28",
          isDark
            ? "bg-gradient-to-b from-[#070809]/7 to-transparent"
            : "bg-gradient-to-b from-[#eef1f4]/8 to-transparent",
        )}
      />

      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 hidden [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_18%_50%,black,transparent_62%)] lg:block",
          isDark
            ? "opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)]"
            : "opacity-[0.11] [background-image:linear-gradient(rgba(18,20,23,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(18,20,23,0.28)_1px,transparent_1px)]",
        )}
      />

      {!reduced ? (
        <motion.div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-0 hidden w-[12%] lg:block",
            isDark
              ? "bg-[linear-gradient(90deg,transparent,rgba(245,168,60,0.08),transparent)]"
              : "bg-[linear-gradient(90deg,transparent,rgba(196,120,24,0.12),transparent)]",
          )}
          initial={{ left: "-10%" }}
          animate={{ left: ["-10%", "110%"] }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "linear",
            delay: 1.2,
          }}
        />
      ) : null}

      {/* Edge HUD marks */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute start-3 top-[4.75rem] size-7 border-s border-t sm:start-4 sm:size-8 lg:start-5 lg:top-24 lg:size-9 xl:start-6",
          isDark ? "border-white/25" : "border-[#121417]/20",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute end-3 top-[4.75rem] size-7 border-e border-t sm:end-4 sm:size-8 lg:end-5 lg:top-24 lg:size-9 xl:end-6",
          isDark ? "border-white/20" : "border-[#121417]/15",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute start-3 bottom-20 size-7 border-s border-b sm:start-4 sm:size-8 lg:start-5 lg:bottom-8 lg:size-9 xl:start-6",
          isDark ? "border-white/20" : "border-[#121417]/15",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute end-3 bottom-20 size-7 border-e border-b sm:end-4 sm:size-8 lg:end-5 lg:bottom-8 lg:size-9 xl:end-6",
          isDark ? "border-white/15" : "border-[#121417]/12",
        )}
      />

      {/* Full-bleed content: hug left + right edges, no center max-width cage */}
      <div className="relative z-10 flex min-h-[100svh] w-full flex-col justify-end px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[5.25rem] sm:px-5 sm:pb-8 md:px-6 lg:justify-center lg:px-8 lg:pb-10 lg:pt-24 xl:px-10 2xl:px-12">
        <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-16">
          {/* Left edge copy */}
          <div className="w-full max-w-[min(100%,34rem)] xl:max-w-[40rem] 2xl:max-w-[44rem]">
            <motion.p
              className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase sm:text-[11px] sm:tracking-[0.2em]"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {t("eyebrow")}
            </motion.p>

            <motion.p
              className={cn(
                "mt-3 font-display font-semibold tracking-[-0.04em] sm:mt-4",
                "text-[clamp(2.4rem,10vw,3.5rem)] leading-[0.88] sm:text-[clamp(2.85rem,7vw,4.25rem)] lg:text-[clamp(3.75rem,5.5vw,5.75rem)] xl:text-[clamp(4.5rem,5vw,6.75rem)]",
                isDark ? "text-white" : "text-[#121417]",
              )}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {t("brand")}
              <span
                className={cn(
                  "mt-1.5 block font-mono text-[0.2em] font-medium tracking-[0.28em] uppercase sm:mt-2",
                  isDark ? "text-white/55" : "text-[#121417]/50",
                )}
              >
                {t("brandSub")}
              </span>
            </motion.p>

            <motion.h1
              className={cn(
                "mt-4 max-w-[19rem] font-display leading-[1.08] tracking-tight sm:mt-5 sm:max-w-md lg:max-w-lg",
                "text-[clamp(1.2rem,4.4vw,1.55rem)] sm:text-[clamp(1.35rem,2.8vw,1.85rem)] lg:text-[clamp(1.6rem,2.2vw,2.45rem)]",
                isDark ? "text-white" : "text-[#121417]",
              )}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {t("titleBefore")}{" "}
              <em
                className={cn(
                  "font-semibold italic",
                  isDark ? "text-white" : "text-[#121417]",
                )}
              >
                {t("titleAccent")}
              </em>{" "}
              {t("titleAfter")}
            </motion.h1>

            <motion.p
              className={cn(
                "mt-3 max-w-[22rem] text-[0.9375rem] leading-relaxed sm:mt-4 sm:max-w-md sm:text-base lg:text-lg",
                isDark ? "text-white/68" : "text-[#121417]/65",
              )}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.68 }}
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              className="mt-5 flex w-full flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-7 sm:gap-3"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link
                href="/products"
                className={cn(
                  "group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight transition min-[420px]:w-auto sm:px-6 sm:py-3.5",
                  isDark
                    ? "bg-white text-[#070809] hover:bg-[#f5a83c]"
                    : "bg-[#121417] text-white hover:bg-accent hover:text-on-accent",
                )}
              >
                {t("explore")}
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/coverage"
                className={cn(
                  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold tracking-tight backdrop-blur-sm transition min-[420px]:w-auto sm:px-6 sm:py-3.5",
                  isDark
                    ? "border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10"
                    : "border-[#121417]/20 bg-white/55 text-[#121417] hover:border-[#121417]/40 hover:bg-white/80",
                )}
              >
                {t("design")}
              </Link>
            </motion.div>
          </div>

          {/* Right edge stats + live chip */}
          <div className="flex w-full flex-col gap-4 sm:gap-5 lg:w-[min(100%,22rem)] lg:shrink-0 lg:items-end xl:w-[24rem]">
            <motion.div
              className={cn(
                "grid w-full grid-cols-3 gap-3 border-t pt-5 sm:gap-4 sm:pt-6 lg:gap-5",
                isDark ? "border-white/15" : "border-[#121417]/12",
              )}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              {STATS.map((item) => (
                <div key={item.key} className="min-w-0 lg:text-end">
                  <p
                    className={cn(
                      "font-display leading-none tracking-tight",
                      "text-[clamp(1.35rem,5vw,1.8rem)] sm:text-[clamp(1.5rem,2.5vw,2rem)] lg:text-[clamp(1.75rem,1.8vw,2.35rem)]",
                      isDark ? "text-white" : "text-[#121417]",
                    )}
                  >
                    {item.value}
                  </p>
                  <p
                    className={cn(
                      "mt-1.5 font-mono text-[9px] leading-snug tracking-[0.1em] uppercase sm:text-[10px] sm:tracking-[0.12em]",
                      isDark ? "text-white/50" : "text-[#121417]/45",
                    )}
                  >
                    {stats(item.key)}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="flex items-center gap-2 self-start lg:self-end"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05 }}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <p
                className={cn(
                  "border px-2.5 py-1.5 font-mono text-[9px] tracking-[0.14em] uppercase backdrop-blur-md sm:px-3 sm:text-[10px] sm:tracking-[0.16em]",
                  isDark
                    ? "border-white/15 bg-black/45 text-white/70"
                    : "border-[#121417]/12 bg-white/70 text-[#121417]/70",
                )}
              >
                {t("caption")} · {siteConfig.founded}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
