"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site, telHref } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,height] duration-300 ${
        overHero
          ? "bg-gradient-to-b from-asphalt/70 to-transparent"
          : "bg-concrete/95 shadow-[0_1px_0_var(--color-kerb)] backdrop-blur"
      }`}
    >
      <div className={`shell flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label="OPS Constructions home">
          <Logo tone={overHero ? "light" : "dark"} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[0.95rem] font-semibold transition-colors ${
                      overHero ? "text-concrete/90 hover:text-white" : "text-asphalt/80 hover:text-asphalt"
                    } ${active ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-signal" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded bg-signal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-signal-ink sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded lg:hidden ${overHero ? "text-concrete" : "text-asphalt"}`}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="h-[calc(100dvh-5rem)] overflow-y-auto border-t border-kerb bg-concrete lg:hidden"
          >
            <ul className="shell flex flex-col py-4">
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-kerb">
                  <Link href={item.href} className="flex items-baseline justify-between py-4">
                    <span className="font-display text-2xl font-semibold">{item.label}</span>
                    <span className="chainage text-steel">Km {i + 1}+000</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="shell pb-8">
              <a href={telHref} className="flex items-center justify-center gap-2 rounded bg-signal px-4 py-3.5 font-semibold text-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
