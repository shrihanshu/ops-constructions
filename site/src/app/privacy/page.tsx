import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How OPS Constructions uses the details you send through this website.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <section className="pb-24 pt-36">
      <div className="shell grid max-w-3xl gap-6">
        <p className="chainage text-signal-ink">Privacy</p>
        <h1 className="text-5xl font-bold">Your details</h1>
        <div className="prose-ops grid gap-4 text-lg text-steel">
          <p>When you send an enquiry, we receive your name, phone number, and any email, location and message you choose to add. We use them only to reply to you about your enquiry.</p>
          <p>We do not sell or share your details with anyone else, and this website does not use advertising or tracking cookies.</p>
          <p>To ask what we hold about you, or to have it deleted, call us on {site.phoneDisplay}.</p>
        </div>
      </div>
    </section>
  );
}
