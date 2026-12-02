import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Chainage, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { photos, services, values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `OPS Constructions is a road construction firm in Lucknow led by proprietor ${site.proprietor}, building and maintaining roads across Uttar Pradesh.`,
  alternates: { canonical: "/about" },
};

const capabilities = [
  { title: "Earthwork", body: "Embankments, cutting and subgrade preparation to line and level." },
  { title: "Pavement", body: "Granular layers, bituminous courses and concrete surfaces." },
  { title: "Drainage", body: "Side drains, pipe and box culverts, outfalls." },
  { title: "Structures", body: "Minor bridges, retaining walls and approach slabs." },
  { title: "Rehabilitation", body: "Milling, base repair and resurfacing of worn roads." },
  { title: "Safety", body: "Marking, studs, signs and crash barriers." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About us"
        title="Built in Lucknow. Built for the road."
        intro="OPS Constructions is a road construction firm that builds, widens and restores roads, and the drains and structures that keep them standing."
        image={photos.rural}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal className="grid content-start gap-6">
            <Chainage km={1} label="Who we are" />
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">One trade, done properly.</h2>
            <div className="prose-ops text-lg text-steel">
              <p>
                We are a road contractor. Not a builder of houses or offices, and not a general contractor who also does roads. Every crew, machine and procedure we have is organised around taking a corridor from bare earth to an opened, marked carriageway.
              </p>
              <p>
                Our office is in Gomti Nagar Extension, Lucknow, and our work is in the districts, towns and villages of Uttar Pradesh: highways, connectivity roads, city streets and the drains and culverts beneath them.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded lg:aspect-auto">
            <Image src={photos.excavator.src} alt={photos.excavator.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="photo object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-kerb bg-slab/60 py-20 sm:py-28">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="grid content-start gap-4">
            <Chainage km={2} label="Vision" />
            <p className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-tight">
              Roads that the people of Uttar Pradesh can rely on in every season.
            </p>
          </div>
          <div className="grid content-start gap-4">
            <Chainage km={3} label="Mission" />
            <p className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-tight">
              Build every road to its drawings, on time, safely, and leave each site better than we found it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead km={4} label="Values" title="How we work." />
          <ul className="grid gap-px overflow-hidden rounded border border-kerb bg-kerb sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="grid content-start gap-3 bg-slab p-7">
                <span className="dash-rule w-12 text-signal" aria-hidden="true" />
                <h3 className="text-2xl font-bold">{v.title}</h3>
                <p className="text-steel">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-asphalt py-20 text-concrete sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="grid content-start gap-6">
            <SectionHead km={5} label="Leadership" title="Led from the site." tone="light" />
            <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded bg-asphalt-2">
              <Image src="/images/anurag-singh.jpg" alt={`${site.proprietor}, Proprietor of OPS Constructions`} fill sizes="20rem" quality={80} className="object-cover object-top" />
            </div>
            <div className="grid gap-1 border-l-2 border-signal pl-5">
              <p className="font-display text-3xl font-bold">{site.proprietor}</p>
              <p className="chainage text-marking">Proprietor</p>
            </div>
            <p className="max-w-md text-concrete/80">
              {site.proprietor} leads OPS Constructions and is the point of contact for every client, from the first site visit and estimate through to handover.
            </p>
          </div>
          <div className="grid content-start gap-6">
            <Chainage km={6} label="Engineering capabilities" tone="light" />
            <ul className="grid gap-px overflow-hidden rounded border border-kerb-dark bg-kerb-dark sm:grid-cols-2">
              {capabilities.map((c) => (
                <li key={c.title} className="grid gap-2 bg-asphalt p-6">
                  <h3 className="text-xl font-bold">{c.title}</h3>
                  <p className="text-sm text-steel-light">{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="text-sm text-steel-light">{services.length} services in all. See the Services page for scope.</p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
          <div className="grid gap-5">
            <Chainage km={7} label="Quality & safety philosophy" />
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">A road is only as good as its worst layer.</h2>
            <p className="max-w-xl text-lg text-steel">
              So every layer is checked before the next covers it, and every work zone is signed and managed before the first machine moves. Quality and safety are part of the programme, not an inspection at the end.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image src={photos.qc.src} alt={photos.qc.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="photo object-cover" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
