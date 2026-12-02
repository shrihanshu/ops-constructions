import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { photos } from "@/lib/content";
import { site, telHref, whatsappHref } from "@/lib/site";
import { Button } from "./ui";

export function CtaBand({ title = "Have a road to build?" }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-asphalt text-concrete">
      <Image src={photos.trails.src} alt="" fill sizes="100vw" quality={70} className="photo -z-10 object-cover opacity-45" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-asphalt via-asphalt/80 to-asphalt/40" />
      <div className="shell grid gap-8 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div className="grid gap-4">
          <p className="chainage text-marking">End of section · Next: your project</p>
          <h2 className="text-[clamp(2.2rem,5vw,3.75rem)] font-bold">{title}</h2>
          <p className="max-w-xl text-lg text-concrete/80">
            Send us the location and drawings, or just a description of the stretch. We will come back with questions, a site visit and an estimate.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <a href={telHref} className="flex items-center justify-center gap-2 rounded bg-signal px-5 py-3.5 font-semibold text-white transition-colors hover:bg-signal-ink">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded border border-concrete/40 px-5 py-3.5 font-semibold transition-colors hover:border-concrete hover:bg-concrete/10">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
          </a>
          <Button href="/contact" variant="light" className="sm:col-span-2 lg:col-span-1">Send an enquiry</Button>
        </div>
      </div>
    </section>
  );
}
