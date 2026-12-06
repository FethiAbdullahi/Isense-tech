"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  brands,
  getBrand,
  getCategoriesByBrand,
  getProductPath,
  getProductsByBrand,
  type BrandId,
  type CatalogProduct,
} from "@/content/catalog";
import { ProductStage } from "@/components/ui/ProductStage";
import { cn } from "@/lib/utils";
import { CompareTray } from "./CompareTray";

export function CatalogExplorer({
  initialBrand,
  searchPlaceholder,
  allCategoriesLabel,
  compareLabel,
  clearLabel,
  addCompareLabel,
  inCompareLabel,
  flagshipLabel,
  brandLineLabel,
  productsLabel,
}: {
  initialBrand?: BrandId;
  searchPlaceholder: string;
  allCategoriesLabel: string;
  compareLabel: string;
  clearLabel: string;
  addCompareLabel: string;
  inCompareLabel: string;
  flagshipLabel: string;
  brandLineLabel: string;
  productsLabel: string;
}) {
  const reduced = useReducedMotion();
  const [brandId, setBrandId] = useState<BrandId>(initialBrand ?? "ajax");
  const [categoryId, setCategoryId] = useState<string | "all">("all");
  const [query, setQuery] = useState("");
  const [compare, setCompare] = useState<CatalogProduct[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpenBrand, setMobileOpenBrand] = useState<BrandId>(
    initialBrand ?? "ajax",
  );

  const brandRowRefs = useRef<Partial<Record<BrandId, HTMLDivElement | null>>>(
    {},
  );
  const productsRef = useRef<HTMLDivElement>(null);

  const brand = getBrand(brandId)!;
  const categories = getCategoriesByBrand(brandId);
  const brandTotal = getProductsByBrand(brandId).length;

  const products = useMemo(() => {
    let list = getProductsByBrand(brandId);
    if (categoryId !== "all") {
      list = list.filter((p) => p.categoryId === categoryId);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q),
      );
    }
    return list;
  }, [brandId, categoryId, query]);

  useEffect(() => {
    if (initialBrand) {
      setBrandId(initialBrand);
      setMobileOpenBrand(initialBrand);
      setCategoryId("all");
    }
  }, [initialBrand]);

  function selectBrand(next: BrandId, opts?: { scrollMobile?: boolean }) {
    setBrandId(next);
    setMobileOpenBrand(next);
    setCategoryId("all");
    setQuery("");
    if (opts?.scrollMobile !== false) {
      requestAnimationFrame(() => {
        brandRowRefs.current[next]?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  }

  function selectCategory(next: string | "all") {
    setCategoryId(next);
    requestAnimationFrame(() => {
      productsRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  }

  function toggleCompare(product: CatalogProduct) {
    setCompare((current) => {
      const exists = current.some(
        (c) => c.brandId === product.brandId && c.slug === product.slug,
      );
      if (exists) {
        return current.filter(
          (c) => !(c.brandId === product.brandId && c.slug === product.slug),
        );
      }
      if (current.length >= 3) return current;
      if (current.length && current[0].brandId !== product.brandId) {
        return [product];
      }
      return [...current, product];
    });
  }

  return (
    <div className="mt-8 pb-16">
      {/* Mobile: accordion brands with categories nested under the open brand */}
      <section className="border border-border bg-panel lg:hidden">
        <div className="border-b border-border px-4 py-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            {productsLabel}
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            Choose a brand to open its categories.
          </p>
        </div>
        <ul className="divide-y divide-border">
          {brands.map((b, i) => {
            const open = mobileOpenBrand === b.id;
            const active = brandId === b.id;
            const cats = getCategoriesByBrand(b.id);
            const total = getProductsByBrand(b.id).length;
            return (
              <li key={b.id}>
                <div
                  ref={(el) => {
                    brandRowRefs.current[b.id] = el;
                  }}
                  className="scroll-mt-24"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => {
                      if (open && active) {
                        setMobileOpenBrand(b.id);
                        return;
                      }
                      selectBrand(b.id);
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-3.5 text-start transition",
                      active
                        ? "bg-accent text-on-accent"
                        : "bg-panel text-foreground",
                    )}
                  >
                    <span className="font-mono text-[9px] tracking-[0.16em] uppercase opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={b.logo}
                      alt=""
                      className={cn(
                        "h-6 w-auto max-w-[3.25rem] object-contain",
                        active
                          ? "opacity-90 brightness-0"
                          : "opacity-60 grayscale",
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg leading-none tracking-tight">
                        {b.name}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] uppercase opacity-70">
                        {total} devices
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 transition",
                        open && "rotate-180",
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key={`${b.id}-cats`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-border bg-background/70"
                      >
                        <nav className="px-2 py-2" aria-label={`${b.name} categories`}>
                          <CategoryButton
                            active={active && categoryId === "all"}
                            label={allCategoriesLabel}
                            count={total}
                            onClick={() => {
                              if (!active) selectBrand(b.id, { scrollMobile: false });
                              selectCategory("all");
                            }}
                          />
                          {cats.map((cat) => (
                            <CategoryButton
                              key={cat.id}
                              active={active && categoryId === cat.id}
                              label={cat.name}
                              count={getProductsByBrand(b.id).filter(
                                (p) => p.categoryId === cat.id,
                              ).length}
                              onClick={() => {
                                if (!active) selectBrand(b.id, { scrollMobile: false });
                                selectCategory(cat.id);
                              }}
                            />
                          ))}
                        </nav>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Desktop brand stage */}
      <section className="relative mt-0 hidden overflow-hidden border border-border bg-panel lg:mt-0 lg:block">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 panel-shear opacity-80"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -end-20 top-0 h-full w-1/2 skew-x-[-12deg] bg-[linear-gradient(105deg,transparent,color-mix(in_srgb,var(--accent)_8%,transparent)_45%,transparent)]"
        />
        <div className="relative grid gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="border-b border-border p-6 md:p-8 lg:border-b-0 lg:border-e">
            <p className="font-mono text-[10px] tracking-[0.24em] text-accent uppercase">
              {brand.flagship ? flagshipLabel : brandLineLabel} · {brandTotal}{" "}
              devices
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={brand.id}
                initial={reduced ? false : { opacity: 0, y: 18, skewX: -2 }}
                animate={{ opacity: 1, y: 0, skewX: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mt-5 flex items-end gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.logo}
                    alt=""
                    className="mb-2 h-10 w-auto max-w-[7rem] object-contain opacity-90 md:h-12"
                  />
                </div>
                <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.92] tracking-tight text-foreground">
                  {brand.name}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary md:text-base">
                  {brand.tagline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-end p-4 md:p-6">
            <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-text-secondary uppercase">
              Switch line
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {brands.map((b, i) => {
                const active = b.id === brandId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => selectBrand(b.id, { scrollMobile: false })}
                    className={cn(
                      "group relative flex items-center justify-between gap-3 overflow-hidden px-4 py-3.5 text-start transition",
                      active
                        ? "bg-accent text-on-accent"
                        : "bg-background/50 text-foreground hover:bg-panel-elevated",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] tracking-[0.16em] uppercase opacity-70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-lg leading-none tracking-tight">
                        {b.name}
                      </span>
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={b.logo}
                      alt=""
                      className={cn(
                        "h-6 w-auto max-w-[3.5rem] object-contain transition",
                        active
                          ? "opacity-90 brightness-0"
                          : "opacity-50 grayscale group-hover:opacity-80 group-hover:grayscale-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Desktop category rail */}
        <aside className="catalog-index-rail hidden lg:sticky lg:top-24 lg:block lg:self-start lg:ps-5">
          <p className="ps-5 font-mono text-[10px] tracking-[0.2em] text-text-secondary uppercase">
            {productsLabel}
          </p>
          <nav className="mt-4 space-y-1">
            <CategoryButton
              active={categoryId === "all"}
              label={allCategoriesLabel}
              count={brandTotal}
              onClick={() => setCategoryId("all")}
            />
            {categories.map((cat) => (
              <CategoryButton
                key={cat.id}
                active={categoryId === cat.id}
                label={cat.name}
                count={getProductsByBrand(brandId).filter(
                  (p) => p.categoryId === cat.id,
                ).length}
                onClick={() => setCategoryId(cat.id)}
              />
            ))}
          </nav>
        </aside>

        <div ref={productsRef} className="min-w-0 scroll-mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                {brand.name} · {products.length} results
              </p>
              <p className="mt-1 font-display text-2xl tracking-tight text-foreground md:text-3xl">
                {categoryId === "all"
                  ? allCategoriesLabel
                  : (categories.find((c) => c.id === categoryId)?.name ??
                    productsLabel)}
              </p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 start-0 size-4 -translate-y-1/2 text-text-secondary" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full border-0 border-b border-border bg-transparent py-3 ps-7 pe-2 text-sm text-foreground outline-none placeholder:text-text-secondary focus:border-accent"
              />
            </label>
          </div>

          <ul className="mt-8">
            <AnimatePresence mode="popLayout">
              {products.map((product, index) => {
                const inCompare = compare.some(
                  (c) =>
                    c.brandId === product.brandId && c.slug === product.slug,
                );
                const isHot = hovered === product.slug;
                const catName =
                  categories.find((c) => c.id === product.categoryId)?.name ??
                  product.categoryId;

                return (
                  <motion.li
                    key={`${product.brandId}-${product.slug}`}
                    layout
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index, 8) * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHovered(product.slug)}
                    onMouseLeave={() => setHovered(null)}
                    className="group relative border-t border-border last:border-b"
                  >
                    <div className="grid items-stretch gap-0 md:grid-cols-[minmax(0,1fr)_min(38%,22rem)]">
                      <div className="relative z-10 flex flex-col justify-between py-7 pe-4 md:py-9 md:pe-8">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="h-px flex-1 bg-border" />
                            <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                              {catName}
                            </span>
                          </div>
                          <Link
                            href={getProductPath(product)}
                            className="mt-4 block"
                          >
                            <h3
                              className={cn(
                                "font-display text-[clamp(1.55rem,3.2vw,2.35rem)] leading-[1.05] tracking-tight transition duration-300",
                                isHot ? "text-accent" : "text-foreground",
                              )}
                            >
                              {product.name}
                            </h3>
                          </Link>
                          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary md:line-clamp-2">
                            {product.summary}
                          </p>
                          {product.featureBars?.[0] ? (
                            <div className="mt-5 max-w-sm">
                              <div className="flex justify-between gap-3 font-mono text-[10px] tracking-[0.14em] text-text-secondary uppercase">
                                <span>{product.featureBars[0].label}</span>
                                <span className="text-foreground">
                                  {product.featureBars[0].value}
                                </span>
                              </div>
                              <div className="catalog-meter mt-2">
                                <div
                                  className="relative z-[1] h-full bg-accent/80 transition-[width] duration-500"
                                  style={{
                                    width: `${product.featureBars[0].level}%`,
                                  }}
                                />
                              </div>
                            </div>
                          ) : null}
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <Link
                            href={getProductPath(product)}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-foreground uppercase transition group-hover:text-accent"
                          >
                            Open
                            <ArrowUpRight className="size-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCompare(product)}
                            className={cn(
                              "font-mono text-[11px] tracking-[0.16em] uppercase transition",
                              inCompare
                                ? "text-accent"
                                : "text-text-secondary hover:text-accent",
                            )}
                          >
                            {inCompare ? inCompareLabel : addCompareLabel}
                          </button>
                        </div>
                      </div>

                      <Link
                        href={getProductPath(product)}
                        className="relative min-h-[14rem] overflow-hidden md:min-h-full"
                      >
                        <ProductStage
                          src={product.image}
                          variant="native"
                          fit="cover"
                          className="absolute inset-0 h-full w-full"
                          imgClassName={cn(
                            "object-[72%_center]",
                            isHot ? "scale-105" : "scale-100",
                          )}
                        />
                        <div
                          aria-hidden
                          className={cn(
                            "absolute inset-y-0 start-0 z-[3] w-1 bg-accent transition-opacity duration-300",
                            isHot ? "opacity-100" : "opacity-0",
                          )}
                        />
                      </Link>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>

            {products.length === 0 ? (
              <li className="border-y border-border py-16 text-center">
                <p className="font-display text-2xl text-foreground">
                  Nothing in this frame
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Clear search or pick another category.
                </p>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <CompareTray
        items={compare}
        onRemove={(slug) =>
          setCompare((c) => c.filter((item) => item.slug !== slug))
        }
        onClear={() => setCompare([])}
        label={compareLabel}
        clearLabel={clearLabel}
      />
    </div>
  );
}

function CategoryButton({
  active,
  label,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative flex w-full items-center gap-3 py-2.5 ps-5 text-start transition",
        active ? "text-accent" : "text-text-secondary hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "absolute start-[0.35rem] size-2 rounded-full border transition",
          active
            ? "border-accent bg-accent"
            : "border-border bg-background",
        )}
      />
      <span className="min-w-0 flex-1 text-sm leading-snug">{label}</span>
      <span className="font-mono text-[10px] tabular-nums opacity-70">
        {count}
      </span>
    </button>
  );
}
