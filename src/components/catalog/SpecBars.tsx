"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { FeatureBar } from "@/content/catalog";

export function SpecBars({ bars }: { bars: FeatureBar[] }) {
  const reduced = useReducedMotion();

  if (!bars.length) return null;

  return (
    <ul className="space-y-7">
      {bars.map((bar, index) => (
        <li key={bar.label}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-text-secondary uppercase">
                {String(index + 1).padStart(2, "0")} · {bar.label}
              </p>
            </div>
            <p className="font-display text-xl tracking-tight text-foreground md:text-2xl">
              {bar.value}
            </p>
          </div>
          <div className="catalog-meter mt-3">
            <motion.div
              className="relative z-[1] h-full bg-accent"
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              style={{
                width: `${Math.min(100, Math.max(4, bar.level))}%`,
                transformOrigin: "left center",
              }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{
                duration: 0.95,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
