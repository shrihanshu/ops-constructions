import type { Metadata } from "next";
import Image from "next/image";
import { Ruler, Truck, Droplets } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { machinery, photos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Machinery & Equipment",
  description:
    "Excavators, motor graders, vibratory rollers, asphalt pavers, cold milling, tippers, water tankers and survey instruments used on OPS Constructions road works.",
  alternates: { canonical: "/machinery" },
};

const noPhotoIcon = { "Tippers and dumpers": Truck, "Water tankers": Droplets, "Survey instruments": Ruler } as const;

export default function MachineryPage() {
  const withPhoto = machinery.filter((m) => m.image);
  const support = machinery.filter((m) => !m.image);

  return (
    <>
      <PageHero
        label="Machinery & equipment"
        title="The plant behind every stretch."
        intro="Road building is a chain of machines: each one prepares the layer for the next. This is the equipment our road works run on, in the order it goes to work."
        image={photos.roller}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12">
          <SectionHead km={1} label="In order of work" title="Earthwork to surface." align="split" intro="From first cut to final pass, these machines set the line, level and density of every layer." />
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {withPhoto.map((m, i) => (
              <Reveal as="article" key={m.name} delay={(i % 3) * 0.06} className="grid content-start gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded bg-kerb">
                  <Image src={m.image!.src} alt={m.image!.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" quality={70} className="photo object-cover" />
                  <span className="chainage absolute left-3 top-3 rounded-sm bg-asphalt/85 px-2 py-1 text-marking">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="chainage text-signal-ink">{m.stage}</p>
                <h2 className="text-2xl font-bold">{m.name}</h2>
                <p className="text-steel">{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-asphalt py-20 text-concrete sm:py-24">
        <div className="shell grid gap-10">
          <SectionHead km={2} label="Site support" title="What keeps the line moving." tone="light" />
          <ul className="grid gap-px overflow-hidden rounded border border-kerb-dark bg-kerb-dark md:grid-cols-2">
            {support.map((m) => {
              const Icon = noPhotoIcon[m.name as keyof typeof noPhotoIcon] ?? Truck;
              return (
                <li key={m.name} className="grid content-start gap-3 bg-asphalt p-7">
                  <Icon className="h-6 w-6 text-marking" aria-hidden="true" strokeWidth={1.75} />
                  <p className="chainage text-steel-light">{m.stage}</p>
                  <h3 className="text-2xl font-bold">{m.name}</h3>
                  <p className="text-steel-light">{m.role}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand title="Need plant and crew on a stretch?" />
    </>
  );
}
