import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "ghost" | "light";
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-signal text-white hover:bg-signal-ink",
  dark: "bg-asphalt text-concrete hover:bg-asphalt-2",
  ghost: "border border-asphalt/25 text-asphalt hover:border-asphalt",
  light: "border border-concrete/40 text-concrete hover:border-concrete hover:bg-concrete/10",
};

export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

// Section label in chainage notation. Km values follow the page's real order of sections.
export function Chainage({ km, label, tone = "dark" }: { km: number; label: string; tone?: "dark" | "light" }) {
  return (
    <p className={`chainage flex items-center gap-3 ${tone === "dark" ? "text-steel" : "text-steel-light"}`}>
      <span className={`whitespace-nowrap ${tone === "dark" ? "text-signal-ink" : "text-marking"}`}>Km {km}+000</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{label}</span>
    </p>
  );
}

export function SectionHead({
  km,
  label,
  title,
  intro,
  tone = "dark",
  align = "left",
}: {
  km: number;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "split";
}) {
  const muted = tone === "dark" ? "text-steel" : "text-steel-light";
  if (align === "split") {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
        <div className="grid gap-4">
          <Chainage km={km} label={label} tone={tone} />
          <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">{title}</h2>
        </div>
        {intro && <p className={`max-w-xl text-lg ${muted}`}>{intro}</p>}
      </div>
    );
  }
  return (
    <div className="grid max-w-3xl gap-4">
      <Chainage km={km} label={label} tone={tone} />
      <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">{title}</h2>
      {intro && <p className={`text-lg ${muted}`}>{intro}</p>}
    </div>
  );
}
