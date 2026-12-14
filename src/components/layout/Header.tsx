"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { siteConfig } from "../../../config/site";
import { cn } from "@/lib/utils";
import { shellClassName } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ProductMegaMenu } from "@/components/catalog/ProductMegaMenu";
import { brands, getCategoriesByBrand } from "@/content/catalog";
import { LocaleSwitcher } from "./LocaleSwitcher";

const links = [
  { href: "/", key: "home" },
  { href: "/products", key: "products", mega: true },
  { href: "/solutions", key: "solutions" },
  { href: "/coverage", key: "coverage" },
  { href: "/about", key: "about" },
  { href: "/partners", key: "partners" },
  { href: "/where-to-buy", key: "whereToBuy" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const catalog = useTranslations("catalog");
  const a11y = useTranslations("a11y");
  const pathname = usePathname();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileBrandId, setMobileBrandId] = useState<string | null>(brands[0]?.id ?? null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onDarkHero = pathname === "/" && !scrolled && !open && theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest?.("[data-menu-toggle]")) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300",
        scrolled || open
          ? "border-b border-border bg-background/95"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className={cn(shellClassName, "flex h-14 items-center justify-between gap-4 md:h-16")}>
        <Link href="/" className="relative z-10 shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/logo-full.png"
            alt={siteConfig.name}
            width={160}
            height={56}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) =>
            "mega" in link && link.mega ? (
              <ProductMegaMenu key={link.href} label={t(link.key)} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-sans text-[13px] transition-colors hover:text-accent",
                  onDarkHero ? "text-white/70 hover:text-white" : "text-text-secondary",
                )}
              >
                {t(link.key)}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/where-to-buy"
            className={cn(
              "rounded-full px-4 py-2 font-sans text-[12px] font-semibold transition",
              onDarkHero
                ? "border border-white/80 bg-white text-[#070809] hover:bg-[#f5a83c] hover:border-[#f5a83c]"
                : "border border-foreground/85 bg-foreground text-background hover:bg-accent hover:border-accent hover:text-on-accent",
            )}
          >
            {t("whereToBuy")}
          </Link>
          <LocaleSwitcher compact />
          <ThemeToggle />
        </div>

        <button
          type="button"
          data-menu-toggle
          className={cn(
            "relative z-50 inline-flex size-10 items-center justify-center rounded-sm border lg:hidden",
            onDarkHero
              ? "border-white/25 text-white"
              : "border-border text-text-secondary",
          )}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? a11y("closeMenu") : a11y("openMenu")}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <>
          <button
            type="button"
            aria-label={a11y("closeMenu")}
            className="fixed inset-0 z-40 bg-background/70 lg:hidden"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            className="absolute inset-x-0 top-full z-50 mx-3 mt-2 overflow-hidden rounded-sm border border-border bg-panel shadow-[var(--shadow)] lg:hidden"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4">
              <LocaleSwitcher />
              <ThemeToggle />
            </div>
            <nav
              className="flex max-h-[min(70dvh,32rem)] flex-col overflow-y-auto p-2"
              aria-label="Mobile"
            >
              {links.map((link) =>
                "mega" in link && link.mega ? (
                  <div key={link.href} className="border-b border-border/70 pb-2">
                    <button
                      type="button"
                      aria-expanded={productsOpen}
                      onClick={() => setProductsOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-sm px-4 py-3.5 font-display text-lg tracking-tight text-foreground transition hover:bg-panel-elevated"
                    >
                      {t(link.key)}
                      <ChevronDown
                        className={cn(
                          "size-4 text-text-secondary transition",
                          productsOpen && "rotate-180",
                        )}
                      />
                    </button>
                    {productsOpen ? (
                      <div className="ms-2 space-y-1 border-s border-border ps-2">
                        <Link
                          href="/products"
                          onClick={() => setOpen(false)}
                          className="block rounded-sm px-3 py-2 text-sm text-accent"
                        >
                          View all brands
                        </Link>
                        {brands.map((brand) => {
                          const brandOpen = mobileBrandId === brand.id;
                          const cats = getCategoriesByBrand(brand.id);
                          return (
                            <div key={brand.id} className="rounded-sm">
                              <button
                                type="button"
                                aria-expanded={brandOpen}
                                onClick={() =>
                                  setMobileBrandId((current) =>
                                    current === brand.id ? null : brand.id,
                                  )
                                }
                                className={cn(
                                  "flex w-full items-center justify-between gap-2 px-3 py-2.5 text-start text-sm transition",
                                  brandOpen
                                    ? "bg-panel-elevated text-foreground"
                                    : "text-text-secondary hover:text-foreground",
                                )}
                              >
                                <span className="truncate font-medium">{brand.name}</span>
                                <ChevronDown
                                  className={cn(
                                    "size-3.5 shrink-0 transition",
                                    brandOpen && "rotate-180",
                                  )}
                                />
                              </button>
                              {brandOpen ? (
                                <div className="mb-2 ms-3 space-y-0.5 border-s border-border ps-3">
                                  <Link
                                    href={`/products/${brand.id}`}
                                    onClick={() => setOpen(false)}
                                    className="block py-1.5 text-sm text-accent"
                                  >
                                    {catalog("allCategories")}
                                  </Link>
                                  {cats.map((cat) => (
                                    <Link
                                      key={cat.id}
                                      href={`/products/${brand.id}`}
                                      onClick={() => setOpen(false)}
                                      className="block py-1.5 text-sm text-text-secondary hover:text-foreground"
                                    >
                                      {cat.name}
                                    </Link>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-sm px-4 py-3.5 font-display text-lg tracking-tight text-foreground transition hover:bg-panel-elevated"
                  >
                    {t(link.key)}
                  </Link>
                ),
              )}
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
