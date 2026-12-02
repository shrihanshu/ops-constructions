// Company facts. Only what is printed on the OPS Constructions office board lives here.
// Add an email or domain once confirmed; anything left undefined is hidden on the site.

export const site = {
  name: "OPS Constructions",
  legalName: "OPS Constructions",
  proprietor: "Anurag Singh",
  gstin: "09PWFPS9264E1ZM",
  phone: "8787015586",
  phoneDisplay: "+91 87870 15586",
  whatsapp: "918787015586",
  email: undefined as string | undefined,
  address: {
    line1: "Laxmi Market, near Janeshwar Mishra Park",
    line2: "Gomti Nagar Extension",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226010",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  mapQuery:
    "Laxmi Market, Janeshwar Mishra Park, Gomti Nagar Extension, Lucknow 226010",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`;

export const telHref = `tel:+91${site.phone}`;

export function whatsappHref(message = "Hello OPS Constructions, I would like to discuss a road project.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/works", label: "Works" },
  { href: "/machinery", label: "Machinery" },
  { href: "/quality-safety", label: "Quality & Safety" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
