import Image from "next/image";
import type { ReactNode } from "react";
import type { Img } from "@/lib/content";
import { Chainage } from "./ui";

// Inner-page header: photograph with an asphalt scrim, title and one line of context.
export function PageHero({
  label,
  title,
  intro,
  image,
  children,
}: {
  label: string;
  title: ReactNode;
  intro: ReactNode;
  image: Img;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-asphalt text-concrete">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        quality={70}
        sizes="100vw"
        className="photo -z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-asphalt via-asphalt/85 to-asphalt/30" />
      <div className="shell grid gap-5 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <Chainage km={0} label={label} tone="light" />
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold">{title}</h1>
        <p className="max-w-2xl text-lg text-concrete/80">{intro}</p>
        {children}
      </div>
    </section>
  );
}
