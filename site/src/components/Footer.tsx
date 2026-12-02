import Link from "next/link";
import { Logo } from "./Logo";
import { fullAddress, mapsHref, nav, site, telHref, whatsappHref } from "@/lib/site";
import { services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-asphalt text-concrete">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
        <div className="grid content-start gap-5">
          <Logo tone="light" className="h-20 w-auto" />
          <p className="max-w-xs text-sm text-steel-light">
            Road construction, widening, rehabilitation and road-safety works from Lucknow.
          </p>
          <p className="chainage text-steel-light">GSTIN {site.gstin}</p>
        </div>

        <div className="grid content-start gap-3">
          <h2 className="chainage text-marking">Company</h2>
          <ul className="grid gap-2 text-sm">
            <li><Link className="text-concrete/80 hover:text-white" href="/">Home</Link></li>
            {nav.map((n) => (
              <li key={n.href}><Link className="text-concrete/80 hover:text-white" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-3">
          <h2 className="chainage text-marking">Services</h2>
          <ul className="grid gap-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link className="text-concrete/80 hover:text-white" href={`/services/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-3">
          <h2 className="chainage text-marking">Office</h2>
          <address className="text-sm not-italic leading-relaxed text-concrete/80">
            {site.name}<br />
            {site.address.line1}<br />
            {site.address.line2}<br />
            {site.address.city} {site.address.pin}, {site.address.state}
          </address>
          <ul className="grid gap-2 text-sm">
            <li><a className="text-concrete hover:text-marking" href={telHref}>{site.phoneDisplay}</a></li>
            <li><a className="text-concrete hover:text-marking" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            {site.email && <li><a className="text-concrete hover:text-marking" href={`mailto:${site.email}`}>{site.email}</a></li>}
            <li><a className="text-concrete/80 hover:text-white" href={mapsHref} target="_blank" rel="noopener noreferrer" aria-label={`Open ${fullAddress} in Google Maps`}>Open in Google Maps</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-kerb-dark">
        <div className="shell flex flex-col gap-2 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-steel-light sm:flex-row sm:justify-between">
          <p>© 2026 {site.name}. Proprietor: {site.proprietor}.</p>
          <p><Link className="hover:text-white" href="/privacy">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
