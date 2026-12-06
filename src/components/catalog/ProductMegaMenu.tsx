"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  brands,
  getCategoriesByBrand,
  getProductPath,
  getProductsByBrand,
} from "@/content/catalog";
import { ProductStage } from "@/components/ui/ProductStage";
import { cn } from "@/lib/utils";

export function ProductMegaMenu({ label }: { label: string }) {
  const catalog = useTranslations("catalog");
  const [open, setOpen] = useState(false);
  const [activeBrand, setActiveBrand] = useState(brands[0].id);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (ref.current && !ref.current.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const brand = brands.find((b) => b.id === activeBrand) ?? brands[0];
  const cats = getCategoriesByBrand(brand.id);
  const featured = getProductsByBrand(brand.id).slice(0, 4);

  return (
    <div
      ref={ref}
      className="relative hidden lg:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1 text-sm font-medium transition",
          open ? "text-accent" : "text-text-secondary hover:text-foreground",
        )}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown
          className={cn("size-3.5 transition", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-14 z-50 px-5 pt-2 sm:px-7 md:top-16 md:px-8 lg:px-10 xl:px-12 2xl:px-14"
          >
            <div className="mx-auto max-w-[min(100%,72rem)] overflow-hidden border border-border bg-panel shadow-[var(--shadow)]">
              <div className="grid lg:grid-cols-[14rem_minmax(0,1fr)_16rem]">
                <div className="border-b border-border bg-background/60 p-3 lg:border-b-0 lg:border-e">
                  {brands.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onMouseEnter={() => setActiveBrand(b.id)}
                      onFocus={() => setActiveBrand(b.id)}
                      onClick={() => setActiveBrand(b.id)}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-3 text-start transition",
                        activeBrand === b.id
                          ? "bg-panel-elevated text-accent"
                          : "text-foreground hover:bg-panel/80",
                      )}
                    >
                      <span className="font-mono text-[9px] tracking-wider opacity-50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-base leading-none">
                          {b.name}
                        </span>
                        {b.flagship ? (
                          <span className="mt-1 block font-mono text-[9px] tracking-[0.16em] uppercase opacity-70">
                            {catalog("flagship")}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setOpen(false)}
                    className="mt-2 block border-t border-border px-3 pt-3 pb-2 font-mono text-[10px] tracking-[0.16em] text-accent uppercase"
                  >
                    {catalog("fullCatalog")} →
                  </Link>
                </div>

                <div className="border-b border-border p-6 lg:border-b-0 lg:border-e">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-text-secondary uppercase">
                    {brand.name}
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-text-secondary">
                    {brand.tagline}
                  </p>
                  <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {cats.map((cat) => (
                      <li key={cat.id}>
                        <Link
                          href={`/products/${brand.id}`}
                          onClick={() => setOpen(false)}
                          className="group inline-flex items-baseline gap-2 text-sm text-foreground transition hover:text-accent"
                        >
                          <span className="font-mono text-[9px] text-accent opacity-0 transition group-hover:opacity-100">
                            →
                          </span>
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-background/40 p-4">
                  <p className="px-1 font-mono text-[10px] tracking-[0.18em] text-text-secondary uppercase">
                    Featured
                  </p>
                  <ul className="mt-3 space-y-2">
                    {featured.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={getProductPath(p)}
                          onClick={() => setOpen(false)}
                          className="group flex gap-3 border border-transparent p-1.5 transition hover:border-border hover:bg-panel"
                        >
                          <span className="relative size-14 shrink-0 overflow-hidden">
                            <ProductStage
                              src={p.image}
                              variant="native"
                              className="absolute inset-0 min-h-0"
                              imgClassName="object-[70%_center]"
                            />
                          </span>
                          <span className="min-w-0 py-0.5">
                            <span className="line-clamp-2 text-sm leading-snug text-foreground group-hover:text-accent">
                              {p.name}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
