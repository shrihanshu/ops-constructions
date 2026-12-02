import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button, Chainage } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getService, services } from "@/lib/content";
import { whatsappHref } from "@/lib/site";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Lucknow and Uttar Pradesh`,
    description: s.short,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [{ url: s.image.src, alt: s.image.alt }] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const index = services.findIndex((x) => x.slug === s.slug);
  const next = services[(index + 1) % services.length];
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <PageHero label={`Service ${String(index + 1).padStart(2, "0")} of ${services.length}`} title={s.title} intro={s.short} image={s.image}>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/contact">Request an estimate</Button>
          <Button href={whatsappHref(`Hello OPS Constructions, I would like to discuss ${s.title.toLowerCase()}.`)} variant="light">
            Ask on WhatsApp
          </Button>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div className="grid content-start gap-8">
            <Chainage km={1} label="The work" />
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-snug">{s.intro}</p>
            <div className="relative aspect-[16/9] overflow-hidden rounded">
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" quality={70} className="photo object-cover" />
            </div>
          </div>

          <aside className="grid content-start gap-6">
            <div className="grid gap-4 rounded border border-kerb bg-slab p-6">
              <p className="chainage text-signal-ink">Scope of work</p>
              <ul className="grid gap-3">
                {s.scope.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 rounded bg-asphalt p-6 text-concrete">
              <p className="chainage text-marking">Plant on site</p>
              <ul className="flex flex-wrap gap-2">
                {s.plant.map((p) => (
                  <li key={p} className="rounded-sm border border-kerb-dark px-3 py-1.5 text-sm">
                    {p}
                  </li>
                ))}
              </ul>
              <Link href="/machinery" className="text-sm font-semibold text-marking hover:underline">
                About our machinery →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-kerb bg-slab/60 py-16">
        <div className="shell grid gap-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Chainage km={2} label="Related services" />
            <Link href={`/services/${next.slug}`} className="font-semibold text-signal-ink hover:underline">
              Next: {next.title} →
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="flex h-full flex-col gap-3 rounded border border-kerb bg-slab p-5 transition-colors hover:border-asphalt">
                  <span className="text-signal-ink">
                    <ServiceIcon name={o.icon} />
                  </span>
                  <span className="font-display text-xl font-semibold">{o.title}</span>
                  <span className="text-sm text-steel">{o.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Need ${s.title.toLowerCase()}?`} />
    </>
  );
}
