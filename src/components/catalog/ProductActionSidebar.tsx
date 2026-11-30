import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import type { CatalogBrand, CatalogProduct } from "@/content/catalog";

export function ProductActionSidebar({
  product,
  brand,
  quoteLabel,
  coverageLabel,
  contactLabel,
  suppliedLabel,
  officialLabel,
  whereToBuyLabel,
  becomePartnerLabel,
}: {
  product: CatalogProduct;
  brand: CatalogBrand;
  quoteLabel: string;
  coverageLabel: string;
  contactLabel: string;
  suppliedLabel: string;
  officialLabel: string;
  whereToBuyLabel: string;
  becomePartnerLabel: string;
}) {
  return (
    <aside className="clip-angle relative overflow-hidden border border-border bg-panel panel-shear p-6 shadow-[var(--shadow)] lg:sticky lg:top-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-8 -top-10 size-40 rotate-12 bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]"
      />
      <div className="relative">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.logo}
            alt=""
            className="h-7 w-auto max-w-[5.5rem] object-contain opacity-80"
          />
          <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            Ethiopia
          </span>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-text-secondary">
          {suppliedLabel}
        </p>
        <div className="mt-6 flex flex-col gap-2.5">
          <Link href="/where-to-buy" className={buttonClass("primary")}>
            {whereToBuyLabel}
            <ArrowUpRight className="size-4" />
          </Link>
          <Link href="/contact" className={buttonClass("secondary")}>
            {quoteLabel}
          </Link>
          <Link href="/coverage" className={buttonClass("secondary")}>
            {coverageLabel}
          </Link>
          <Link
            href="/partners"
            className="inline-flex items-center gap-1.5 pt-1 text-sm text-text-secondary transition hover:text-accent"
          >
            {becomePartnerLabel}
            <ArrowUpRight className="size-3.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition hover:text-accent"
          >
            {contactLabel}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        {product.sourceUrl ? (
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 border-t border-border pt-4 font-mono text-[10px] tracking-[0.14em] text-text-secondary uppercase transition hover:text-accent"
          >
            {officialLabel}
            <ArrowUpRight className="size-3" />
          </a>
        ) : null}
      </div>
    </aside>
  );
}
