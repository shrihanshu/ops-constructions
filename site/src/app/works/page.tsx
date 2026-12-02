import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Chainage } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { photos, works } from "@/lib/content";

export const metadata: Metadata = {
  title: "Works We Execute",
  description:
    "Highway stretches, rural connectivity roads, city and link roads, widening, resurfacing, drainage and structures, township roads and road safety installations.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <PageHero
        label="Works we execute"
        title="The roads we take on."
        intro="Eight kinds of road work, from national highway stretches to village connectivity roads, each built to the drawings and specification of the contract."
        image={photos.carriageway}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-20 sm:gap-28">
          {works.map((w, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal as="article" key={w.title} className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                <div className={`relative aspect-[4/3] overflow-hidden rounded ${flip ? "lg:order-2" : ""}`}>
                  <Image src={w.image.src} alt={w.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="photo object-cover" />
                </div>
                <div className="grid content-start gap-5">
                  <Chainage km={i + 1} label={w.setting} />
                  <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">{w.title}</h2>
                  <p className="max-w-xl text-lg text-steel">{w.description}</p>
                  <dl className="grid gap-px overflow-hidden rounded border border-kerb bg-kerb sm:grid-cols-3">
                    {w.typical.map((t, k) => (
                      <div key={t} className="grid gap-1 bg-slab p-4">
                        <dt className="chainage text-signal-ink">Typical {k + 1}</dt>
                        <dd className="text-sm font-semibold">{t}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand title="Have one of these on your desk?" />
    </>
  );
}
