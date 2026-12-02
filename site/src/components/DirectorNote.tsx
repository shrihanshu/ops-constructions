import Image from "next/image";
import { Phone } from "lucide-react";
import { Chainage } from "./ui";
import { Reveal } from "./Reveal";
import { site, telHref } from "@/lib/site";

// Director's note on the homepage, in Anurag Singh's voice.
// The wording is a draft for him to approve or rewrite.
export function DirectorNote({ km }: { km: number }) {
  return (
    <section className="border-b border-kerb bg-slab py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded bg-kerb">
            <Image
              src="/images/anurag-singh.jpg"
              alt={`${site.proprietor}, Proprietor of OPS Constructions`}
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
              quality={80}
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 rounded bg-asphalt px-5 py-4 text-concrete sm:left-auto sm:right-[-1.25rem] sm:w-64">
            <p className="font-display text-2xl font-bold">{site.proprietor}</p>
            <p className="chainage text-marking">Proprietor, OPS Constructions</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid content-start gap-7">
          <Chainage km={km} label="Director's note" />
          <blockquote className="grid gap-6">
            <span aria-hidden="true" className="font-display text-7xl leading-[0.5] text-signal">&ldquo;</span>
            <p className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.15]">
              Every road we build carries someone&apos;s day: produce to the mandi, children to school, an ambulance to the hospital.
            </p>
            <div className="prose-ops max-w-2xl text-lg text-steel">
              <p>
                That is why we treat every layer as if the whole road depends on it, because it does. Our promises are simple: we build to the drawing, we are honest about time and cost, and we stay on site until the work is right.
              </p>
              <p>
                I am personally involved in every job, from the first site visit to handover. If you have a road to build, widen or repair, I would be glad to hear from you.
              </p>
            </div>
            <footer className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-kerb pt-6">
              <cite className="not-italic">
                <span className="block font-display text-xl font-bold">{site.proprietor}</span>
                <span className="text-sm text-steel">Proprietor</span>
              </cite>
              <a href={telHref} className="inline-flex items-center gap-2 rounded bg-asphalt px-4 py-2.5 text-sm font-semibold text-concrete transition-colors hover:bg-asphalt-2">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
