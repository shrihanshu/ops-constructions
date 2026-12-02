import Image from "next/image";
import logoDark from "../../public/brand/ops-logo.png";
import logoLight from "../../public/brand/ops-logo-light.png";

// The OPS Constructions logo: road in perspective above the OPS wordmark.
// "dark" is the full-colour logo for light backgrounds; "light" swaps the charcoal for off-white on dark backgrounds.
export function Logo({ tone = "dark", className = "h-12 w-auto sm:h-14" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src={tone === "dark" ? logoDark : logoLight}
      alt="OPS Constructions"
      className={className}
      sizes="160px"
      quality={80}
      preload
    />
  );
}
