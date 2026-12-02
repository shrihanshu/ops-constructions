"use client";

import Link from "next/link";
import { useState } from "react";
import { layers, services } from "@/lib/content";

const W = 640;
const cx = W / 2;
const c = 10; // camber rise at the crown
const TOP = 40;
const DEPTH = 2.4; // vertical exaggeration so thin courses stay readable
// Each layer is a little wider than the one above, like a built-up embankment.
const bands = layers.map((l, i) => {
  const top = TOP + layers.slice(0, i).reduce((sum, x) => sum + x.h * DEPTH, 0);
  return { ...l, h: l.h * DEPTH, top, bottom: top + l.h * DEPTH, wTop: 200 + i * 22, wBot: 200 + (i + 1) * 22 };
});
const total = bands[bands.length - 1].bottom;

// Interactive pavement cross-section: the one drawn moment on the site.
// Hover or tap a layer to read what it does and which service builds it.
export function CrossSection() {
  const [active, setActive] = useState(0);
  const layer = layers[active];
  const service = services.find((s) => s.slug === layer.service);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${total + 40}`} className="w-full" role="img" aria-label="Cross-section of a flexible pavement, from wearing course down to subgrade">
          {bands.map((b, i) => {
            const d = `M${cx - b.wTop} ${b.top + c} Q${cx} ${b.top - c} ${cx + b.wTop} ${b.top + c} L${cx + b.wBot} ${b.bottom + c} Q${cx} ${b.bottom - c} ${cx - b.wBot} ${b.bottom + c} Z`;
            const on = i === active;
            return (
              <g key={b.code} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} tabIndex={0} role="button" aria-pressed={on} aria-label={`${b.name} (${b.code})`} className="cursor-pointer outline-none">
                <path d={d} fill={b.color} stroke={on ? "#e2601b" : "#eef0ef"} strokeWidth={on ? 3 : 1} strokeLinejoin="round" />
                <text x={cx + b.wTop - 18} y={b.top + b.h / 2 + 9} textAnchor="end" fontFamily="var(--font-mono)" fontSize="15" fill={i < 2 ? "#eef0ef" : "#151a20"}>
                  {b.code}
                </text>
                <text x={cx - b.wTop + 18} y={b.top + b.h / 2 + 9} className="hidden sm:inline" fontFamily="var(--font-sans)" fontSize="15" fill={i < 2 ? "#eef0ef" : "#151a20"} opacity={on ? 1 : 0.75}>
                  {b.name}
                </text>
              </g>
            );
          })}
          {/* centre-line marking on the crown */}
          <path d={`M${cx - 26} ${TOP} h52`} stroke="#f2c230" strokeWidth="4" />
          <text x={cx} y={total + 34} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fill="#5d6873">
            Flexible pavement · indicative proportions
          </text>
        </svg>
      </div>

      <div className="grid gap-4 rounded border border-kerb bg-slab p-6" aria-live="polite">
        <p className="chainage text-signal-ink">{layer.code}</p>
        <h3 className="text-3xl font-bold">{layer.name}</h3>
        <p className="text-steel">{layer.role}</p>
        {service && (
          <Link href={`/services/${service.slug}`} className="font-semibold text-signal-ink underline-offset-4 hover:underline">
            Built under: {service.title} →
          </Link>
        )}
        <ol className="mt-2 grid gap-1">
          {layers.map((l, i) => (
            <li key={l.code}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm transition-colors ${i === active ? "bg-asphalt text-concrete" : "hover:bg-concrete"}`}
              >
                <span>{l.name}</span>
                <span className="font-mono text-xs opacity-70">{l.code}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
