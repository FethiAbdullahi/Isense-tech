import { Link } from "@/i18n/navigation";
import { ProductStage } from "@/components/ui/ProductStage";
import {
  getHubProducts,
  getProductPath,
  type CatalogProduct,
} from "@/content/catalog";

export function CompatMatrix({
  product,
  title,
}: {
  product: CatalogProduct;
  title: string;
}) {
  if (!product.compatHubIds?.length) return null;
  const hubs = getHubProducts().filter((h) =>
    product.compatHubIds!.includes(h.slug),
  );
  if (!hubs.length) return null;

  return (
    <section className="mt-14">
      <div className="border-b border-border pb-4">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
          Matrix
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
          {title}
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Works with these Ajax control panels in the iSense catalog.
        </p>
      </div>
      <ul className="mt-2">
        {hubs.map((hub, i) => (
          <li key={hub.slug}>
            <Link
              href={getProductPath(hub)}
              className="group grid grid-cols-[3rem_4.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5 transition hover:bg-panel/40"
            >
              <span className="font-mono text-[11px] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative aspect-square overflow-hidden border border-border">
                <ProductStage
                  src={hub.image}
                  variant="native"
                  className="absolute inset-0 min-h-0"
                  imgClassName="object-[70%_center]"
                />
              </span>
              <span>
                <span className="block font-display text-xl tracking-tight text-foreground transition group-hover:text-accent">
                  {hub.name}
                </span>
                <span className="mt-1 block text-sm text-text-secondary line-clamp-1">
                  {hub.summary}
                </span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                Compatible
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
