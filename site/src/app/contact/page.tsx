import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone, Receipt } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Chainage } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { photos } from "@/lib/content";
import { fullAddress, mapsHref, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${site.phoneDisplay}, WhatsApp or send an enquiry to OPS Constructions, Gomti Nagar Extension, Lucknow.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  return (
    <>
      <PageHero
        label="Contact"
        title="Talk to us about your road."
        intro="Call, WhatsApp or send the form. Share the location and what the road needs; drawings help, but a description is enough to start."
        image={photos.trails}
      />

      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="grid content-start gap-8">
            <Chainage km={1} label="Reach us" />
            <ul className="grid gap-px overflow-hidden rounded border border-kerb bg-kerb">
              <li className="bg-slab">
                <a href={telHref} className="flex items-start gap-4 p-5 transition-colors hover:bg-concrete">
                  <Phone className="mt-1 h-5 w-5 text-signal" aria-hidden="true" />
                  <span className="grid gap-0.5">
                    <span className="chainage text-steel">Phone</span>
                    <span className="font-display text-2xl font-semibold">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="bg-slab">
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 transition-colors hover:bg-concrete">
                  <MessageCircle className="mt-1 h-5 w-5 text-signal" aria-hidden="true" />
                  <span className="grid gap-0.5">
                    <span className="chainage text-steel">WhatsApp</span>
                    <span className="font-semibold">Message us with your enquiry</span>
                  </span>
                </a>
              </li>
              <li className="bg-slab">
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 transition-colors hover:bg-concrete">
                  <MapPin className="mt-1 h-5 w-5 text-signal" aria-hidden="true" />
                  <span className="grid gap-0.5">
                    <span className="chainage text-steel">Office</span>
                    <address className="not-italic">{fullAddress}</address>
                  </span>
                </a>
              </li>
              {site.email && (
                <li className="bg-slab">
                  <a href={`mailto:${site.email}`} className="flex items-start gap-4 p-5 hover:bg-concrete">
                    <span className="grid gap-0.5">
                      <span className="chainage text-steel">Email</span>
                      <span className="font-semibold">{site.email}</span>
                    </span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-4 bg-slab p-5">
                <Receipt className="mt-1 h-5 w-5 text-signal" aria-hidden="true" />
                <span className="grid gap-0.5">
                  <span className="chainage text-steel">GSTIN</span>
                  <span className="font-mono">{site.gstin}</span>
                </span>
              </li>
            </ul>
            <div className="overflow-hidden rounded border border-kerb">
              <iframe
                title="OPS Constructions office on Google Maps"
                src={mapSrc}
                className="block aspect-[4/3] w-full grayscale-[0.4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid content-start gap-6">
            <Chainage km={2} label="Send an enquiry" />
            <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold">Tell us what the road needs.</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
