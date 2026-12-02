"use server";

import { site } from "@/lib/site";

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; fields?: Record<string, string> }
  | { status: "sent"; name: string }
  | { status: "whatsapp"; name: string; href: string };

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

// Sends the enquiry by email when RESEND_API_KEY and ENQUIRY_TO_EMAIL are set.
// Until then, it hands the visitor a WhatsApp message with their enquiry filled in,
// so no enquiry is lost while email is being set up.
export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: bots fill hidden fields.
  if (clean(formData.get("company_website"), 200)) return { status: "sent", name: "" };

  const name = clean(formData.get("name"), 100);
  const phone = clean(formData.get("phone"), 20);
  const email = clean(formData.get("email"), 120);
  const work = clean(formData.get("work"), 80);
  const location = clean(formData.get("location"), 160);
  const message = clean(formData.get("message"), 2000);

  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Enter your name.";
  if (!/^[+\d][\d\s-]{8,15}$/.test(phone)) fields.phone = "Enter a phone number we can call, for example 98765 43210.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Check the email address, or leave it empty.";
  if (message.length < 10) fields.message = "Tell us a little about the work: the road, its length or what needs doing.";
  if (Object.keys(fields).length) return { status: "error", message: "A few details need fixing before we can send this.", fields };

  const text = [
    `New enquiry from the website`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : false,
    work ? `Type of work: ${work}` : false,
    location ? `Location: ${location}` : false,
    ``,
    message,
  ]
    .filter((l) => l !== false)
    .join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL ?? "OPS Constructions website <onboarding@resend.dev>";

  if (key && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email || undefined,
          subject: `Website enquiry: ${work || "road work"} from ${name}`,
          text,
        }),
      });
      if (res.ok) return { status: "sent", name };
    } catch {
      // fall through to WhatsApp
    }
  }

  const wa = `Hello ${site.name},\n\n${message}\n\nName: ${name}\nPhone: ${phone}${work ? `\nWork: ${work}` : ""}${location ? `\nLocation: ${location}` : ""}`;
  return { status: "whatsapp", name, href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(wa)}` };
}
