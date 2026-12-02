import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="pb-24 pt-40">
      <div className="shell grid max-w-2xl gap-6">
        <p className="chainage text-signal-ink">Km 404+000 · Road closed</p>
        <h1 className="text-[clamp(2.6rem,6vw,4.5rem)] font-bold">This stretch isn&apos;t built yet.</h1>
        <p className="text-lg text-steel">The page you were looking for doesn&apos;t exist or has moved. Take a diversion to one of these instead.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/">Home</Button>
          <Button href="/services" variant="ghost">Services</Button>
          <Button href="/contact" variant="ghost">Contact</Button>
        </div>
      </div>
    </section>
  );
}
