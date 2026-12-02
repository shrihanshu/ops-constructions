import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CrossSection } from "@/components/CrossSection";
import { photos, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Road Construction Services",
  description:
    "Highway and road construction, rural roads, asphalt paving, widening and strengthening, rehabilitation, drainage and culverts, minor bridges, and road marking and safety works in Uttar Pradesh.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Road works, from subgrade to signage."
        intro="Nine services that cover the full life of a road: building it, widening it, keeping water out of it, repairing it and making it safe to drive."
        image={photos.paver}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-8">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-6 border-t border-kerb pt-8 md:grid-cols-[280px_1fr_auto] md:items-center md:gap-10"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 280px, 100vw" quality={70} className="photo object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="grid gap-3">
                  <p className="chainage flex items-center gap-2 text-signal-ink">
                    <ServiceIcon name={s.icon} className="h-4 w-4" /> Service {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
                  <p className="max-w-2xl text-steel">{s.short}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-signal-ink">
                  Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-kerb bg-slab/60 py-20 sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead km={1} label="Pavement layers" title="Where each service fits." intro="Select a layer of the road to see the service that builds it." align="split" />
          <CrossSection />
        </div>
      </section>

      <CtaBand title="Tell us about the stretch." />
    </>
  );
}
