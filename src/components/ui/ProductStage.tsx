import { cn } from "@/lib/utils";

type ProductStageProps = {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  /**
   * native = Ajax CDN hero already includes wavy basin (preferred).
   * staged = CSS basins behind a cutout packshot.
   */
  variant?: "native" | "staged";
  tone?: "dark" | "light";
  fit?: "contain" | "cover";
};

/**
 * Product media well. Prefer `native` when the asset is Ajax’s exact hero
 * (device + concentric stadium waves baked into the JPEG).
 */
export function ProductStage({
  src,
  alt = "",
  className,
  imgClassName,
  variant = "native",
  tone = "light",
  fit = "cover",
}: ProductStageProps) {
  if (variant === "native") {
    return (
      <div
        className={cn(
          "product-stage product-stage--native relative overflow-hidden",
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={cn(
            "absolute inset-0 h-full w-full transition duration-700 ease-out",
            fit === "cover" ? "object-cover" : "object-contain",
            "object-center",
            imgClassName,
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "product-stage relative overflow-hidden",
        tone === "light" ? "product-stage--light" : "product-stage--dark",
        className,
      )}
    >
      <div aria-hidden className="product-stage__basin product-stage__basin--outer" />
      <div aria-hidden className="product-stage__basin product-stage__basin--mid" />
      <div aria-hidden className="product-stage__basin product-stage__basin--inner" />
      <div aria-hidden className="product-stage__waves" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={cn(
          "product-stage__shot relative z-[2]",
          fit === "cover" ? "h-full w-full object-cover" : "h-[72%] w-[72%] object-contain",
          imgClassName,
        )}
      />
    </div>
  );
}
