import type { Metadata } from "next";
import Image from "next/image";
import { Check, HardHat, Leaf, Lightbulb, TrafficCone, Wrench } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Chainage, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { environment, photos, qualityChecks, safety } from "@/lib/content";

export const metadata: Metadata = {
  title: "Quality & Safety",
  description:
    "How OPS Constructions controls quality on road works, layer by layer, and keeps crews and road users safe in every work zone.",
  alternates: { canonical: "/quality-safety" },
};

const safetyIcons = [TrafficCone, HardHat, Wrench, Lightbulb];

export default function QualitySafetyPage() {
  return (
    <>
      <PageHero
        label="Quality & safety"
        title="Checked before it is covered."
        intro="Roads fail where a layer was rushed. Our quality control is built into the sequence of work, and our safety practice starts before the first machine moves."
        image={photos.qc}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead
            km={1}
            label="Quality assurance"
            title="Quality control, stage by stage."
            intro="Materials, layers and finished surfaces are checked against the specification in each contract, and the results are kept for every stretch."
            align="split"
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {qualityChecks.map((q, i) => (
              <Reveal as="li" key={q.title} delay={i * 0.08} className="grid content-start gap-5 rounded border border-kerb bg-slab p-7">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-bold">{q.title}</h3>
                  <span className="font-mono text-sm text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="grid gap-3">
                  {q.items.map((it) => (
                    <li key={it} className="flex gap-3 text-steel">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-kerb bg-slab/60 py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image src={photos.survey.src} alt={photos.survey.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="photo object-cover" />
          </div>
          <div className="grid content-start gap-5">
            <Chainage km={2} label="Construction standards" />
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold">Built to the drawing, not near it.</h2>
            <div className="prose-ops text-lg text-steel">
              <p>
                Every road we build follows the drawings, specification and quality requirements set by the client in the contract. Lines and levels are set out by instrument, not by eye, and checked again before each layer is accepted.
              </p>
              <p>
                Where the client appoints an engineer or inspector, we work to their approvals at each stage and keep the records they need to sign off the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-asphalt py-20 text-concrete sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead km={3} label="Workplace safety" title="Everyone goes home." intro="Crews, drivers and pedestrians share our work zones. These are the rules we run them by." tone="light" align="split" />
          <ul className="grid gap-px overflow-hidden rounded border border-kerb-dark bg-kerb-dark sm:grid-cols-2">
            {safety.map((s, i) => {
              const Icon = safetyIcons[i];
              return (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="grid content-start gap-3 bg-asphalt p-7 sm:p-9">
                  <Icon className="h-6 w-6 text-marking" aria-hidden="true" strokeWidth={1.75} />
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="text-steel-light">{s.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div className="grid content-start gap-6">
            <SectionHead km={4} label="Environmental responsibility" title="Lighter on the land around the road." />
            <ul className="grid gap-4">
              {environment.map((e) => (
                <li key={e} className="flex gap-3 border-t border-kerb pt-4 text-lg">
                  <Leaf className="mt-1 h-5 w-5 shrink-0 text-signal" aria-hidden="true" strokeWidth={1.75} />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image src={photos.barriers.src} alt={photos.barriers.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="photo object-cover" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
