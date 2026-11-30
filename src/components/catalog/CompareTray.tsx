"use client";

import { X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ProductStage } from "@/components/ui/ProductStage";
import { getProductPath, type CatalogProduct } from "@/content/catalog";

export function CompareTray({
  items,
  onRemove,
  onClear,
  label,
  clearLabel,
}: {
  items: CatalogProduct[];
  onRemove: (slug: string) => void;
  onClear: () => void;
  label: string;
  clearLabel: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-[color-mix(in_srgb,var(--panel)_92%,transparent)] px-4 py-4 shadow-[0_-16px_48px_rgba(8,10,14,0.45)] backdrop-blur-md md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            {label} · {items.length}/3
          </p>
          <ul className="mt-3 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item, index) => (
              <li
                key={`${item.brandId}-${item.slug}`}
                className="relative flex w-40 shrink-0 flex-col overflow-hidden border border-border bg-background"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ProductStage
                    src={item.image}
                    variant="native"
                    className="absolute inset-0 min-h-0"
                    imgClassName="object-[70%_center]"
                  />
                  <span className="absolute start-2 top-2 z-[3] font-mono text-[10px] text-foreground/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2 p-2">
                  <Link
                    href={getProductPath(item)}
                    className="line-clamp-2 text-xs font-medium leading-snug text-foreground hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => onRemove(item.slug)}
                    className="shrink-0 text-text-secondary hover:text-foreground"
                    aria-label={`Remove ${item.name}`}
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="shrink-0 self-start border border-border px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase transition hover:border-accent hover:text-accent sm:self-end"
        >
          {clearLabel}
        </button>
      </div>
    </div>
  );
}
