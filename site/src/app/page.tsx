import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Button, Chainage, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CrossSection } from "@/components/CrossSection";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { DirectorNote } from "@/components/DirectorNote";
import { machinery, photos, process, reasons, services, works } from "@/lib/content";
import { site, telHref, whatsappHref } from "@/lib/site";

export default function Home() {
  const featured = works.slice(0, 3);
  return (
    <>
      {/* Km 0: hero */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-asphalt text-concrete">
        <Image src={photos.hero.src} alt={photos.hero.alt} fill preload quality={80} sizes="100vw" className="photo -z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt via-asphalt/55 to-asphalt/20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-asphalt/75 via-asphalt/30 to-transparent" />
        <div className="shell grid gap-10 pb-14 pt-40 sm:pb-20">
          <div className="grid max-w-4xl gap-6">
            <Chainage km={0} label="Road construction · Lucknow, Uttar Pradesh" tone="light" />
            <h1 className="text-[clamp(3rem,8.5vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.01em]">
              Roads built to carry a region.
            </h1>
            <p className="max-w-2xl text-lg text-concrete/85 sm:text-xl">
              OPS Constructions builds, widens and restores roads across Uttar Pradesh, from the first cut of earthwork to the last line of marking.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/works">See the works we execute</Button>
              <Button href="/contact" variant="light">Request an estimate</Button>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded border border-concrete/15 bg-concrete/15 sm:grid-cols-3">
            {["Earthwork & subgrade", "Granular base & asphalt", "Drainage, structures & marking"].map((t, i) => (
              <div key={t} className="flex items-center justify-between gap-4 bg-asphalt/70 px-5 py-4 backdrop-blur">
                <span className="font-semibold">{t}</span>
                <span className="chainage text-marking">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Km 1: director's note */}
      <DirectorNote km={1} />

      {/* Km 2: intro */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <Reveal className="grid gap-6">
            <Chainage km={2} label="Who we are" />
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">A road contractor, start to finish.</h2>
            <div className="prose-ops max-w-xl text-lg text-steel">
              <p>
                OPS Constructions is a Lucknow-based firm that does one thing: roads, and the civil works a road depends on. Highways, village connectivity roads, city streets, widening, resurfacing, drains, culverts and safety installations.
              </p>
              <p>
                Our office is in Gomti Nagar Extension, Lucknow, and our work runs across the districts, towns and villages of Uttar Pradesh, with decisions made close to the ground and every layer accountable.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/about" variant="dark">About OPS</Button>
              <Button href="/quality-safety" variant="ghost">How we build</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Image src={photos.qc.src} alt={photos.qc.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="photo object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded bg-asphalt p-5 text-concrete sm:left-auto sm:w-72">
              <p className="chainage text-marking">On every stretch</p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug">No layer is covered until it has been checked.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Km 2: capabilities as a cross-section */}
      <section className="border-y border-kerb bg-slab/60 py-20 sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead
            km={3}
            label="Capabilities"
            title="Every layer of the road."
            intro="A road is a stack of layers, each with a job. Select a layer to see what it does and which of our services builds it."
            align="split"
          />
          <Reveal>
            <CrossSection />
          </Reveal>
        </div>
      </section>

      {/* Km 3: works */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead km={4} label="Works we execute" title="The roads we take on." />
            <Button href="/works" variant="ghost" className="self-start sm:self-auto">All types of work</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} as="article" className="group grid content-start gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded">
                  <Image src={w.image.src} alt={w.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" quality={70} className="photo object-cover transition-transform duration-700 ease-[var(--ease-road)] group-hover:scale-[1.03]" />
                  <span className="chainage absolute left-4 top-4 rounded-sm bg-asphalt/85 px-2 py-1 text-marking">{w.setting}</span>
                </div>
                <h3 className="text-2xl font-bold">{w.title}</h3>
                <p className="text-steel">{w.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Km 4: services */}
      <section className="bg-asphalt py-20 text-concrete sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead km={5} label="Services" title="Nine services, one corridor." intro="From a new highway to a single culvert, each service can be taken on alone or as part of a full road contract." tone="light" align="split" />
          <ul className="grid gap-px overflow-hidden rounded border border-kerb-dark bg-kerb-dark sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="bg-asphalt">
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-asphalt-2 sm:p-7">
                  <span className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-sm border border-kerb-dark text-marking">
                      <ServiceIcon name={s.icon} />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-steel-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-semibold">{s.title}</span>
                  <span className="text-sm text-steel-light">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Km 5: machinery */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead km={6} label="Machinery & equipment" title="The plant behind every stretch." />
            <Button href="/machinery" variant="ghost" className="self-start sm:self-auto">Machinery & equipment</Button>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
            {machinery.filter((m) => m.image).map((m) => (
              <article key={m.name} className="grid w-[78%] shrink-0 snap-start content-start gap-3 sm:w-[44%] lg:w-[30%]">
                <div className="relative aspect-[3/2] overflow-hidden rounded bg-kerb">
                  <Image src={m.image!.src} alt={m.image!.alt} fill sizes="(min-width: 1024px) 30vw, 78vw" quality={70} className="photo object-cover" />
                </div>
                <p className="chainage text-signal-ink">{m.stage}</p>
                <h3 className="text-xl font-bold">{m.name}</h3>
                <p className="text-sm text-steel">{m.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Km 6: why */}
      <section className="border-t border-kerb bg-slab/60 py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="grid content-start gap-6">
            <SectionHead km={7} label="Why OPS" title="What you can hold us to." />
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Image src={photos.repair.src} alt={photos.repair.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="photo object-cover" />
            </div>
          </div>
          <ul className="grid content-start gap-0 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.06} className="grid content-start gap-3 border-t border-kerb py-8 sm:pr-8 sm:[&:nth-child(even)]:pl-8 sm:[&:nth-child(even)]:pr-0 sm:[&:nth-child(even)]:border-l">
                <span className="dash-rule w-16 text-signal" aria-hidden="true" />
                <h3 className="text-2xl font-bold">{r.title}</h3>
                <p className="text-steel">{r.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Km 7: quality */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-10 rounded bg-asphalt p-8 text-concrete sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:p-16">
          <div className="grid gap-5">
            <Chainage km={8} label="Quality & safety" tone="light" />
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">Checked layer by layer. Safe lane by lane.</h2>
            <p className="max-w-xl text-lg text-concrete/80">
              Thickness, density and levels are checked before each layer is covered. Work zones are signed, lit and managed so traffic keeps moving and crews go home safe.
            </p>
            <div>
              <Button href="/quality-safety">Our quality and safety practice</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image src={photos.survey.src} alt={photos.survey.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="photo object-cover" />
          </div>
        </div>
      </section>

      {/* Km 8: process */}
      <section className="pb-20 sm:pb-28">
        <div className="shell grid gap-12">
          <SectionHead km={9} label="How a job runs" title="From site visit to handover." intro="Six stages, in this order, on every contract." align="split" />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            <span aria-hidden="true" className="dash-rule absolute left-0 right-0 top-5 hidden text-kerb lg:block" />
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="relative grid content-start gap-3">
                <span className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-signal bg-concrete font-mono text-sm font-medium text-signal-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="text-sm text-steel">{p.body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <a href={telHref} className="inline-flex items-center gap-2 rounded bg-asphalt px-5 py-3 font-semibold text-concrete hover:bg-asphalt-2">
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-asphalt/25 px-5 py-3 font-semibold hover:border-asphalt">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
