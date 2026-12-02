import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, JetBrains_Mono, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChainageRail } from "@/components/ChainageRail";
import { site } from "@/lib/site";
import { photos, services } from "@/lib/content";

const barlow = Barlow_Semi_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
const source = Source_Sans_3({ variable: "--font-source", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const description =
  "OPS Constructions is a road construction company in Lucknow, Uttar Pradesh: highways, rural roads, asphalt paving, widening, rehabilitation, drainage, culverts and road safety works.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "OPS Constructions | Road Construction Company in Lucknow", template: "%s | OPS Constructions" },
  description,
  applicationName: site.name,
  keywords: ["road construction company Lucknow", "road contractor Uttar Pradesh", "asphalt paving", "highway construction", "rural road construction", "road widening", "culvert construction", "road marking"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "OPS Constructions | Road Construction in Lucknow",
    description,
    images: [{ url: photos.hero.src, width: 2400, height: 1350, alt: photos.hero.alt }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#151a20",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.name,
  url: site.url,
  telephone: `+91${site.phone}`,
  image: `${site.url}${photos.hero.src}`,
  founder: { "@type": "Person", name: site.proprietor, jobTitle: "Proprietor" },
  taxID: site.gstin,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  areaServed: { "@type": "State", name: "Uttar Pradesh" },
  description,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Road construction services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${barlow.variable} ${source.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[60] rounded bg-signal px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Header />
        <ChainageRail />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
