"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONTACT_PHONE, CONTACT_PHONE_E164, CTA_LABEL } from "@/lib/constants";
import { VIDEOS } from "@/lib/videos";

/*
 * Full-bleed hero: four stock clips crossfading behind the headline, one per part of the
 * work (orders, finance, production, sales). Only the visible clip plays. A pause control
 * covers WCAG 2.2.2; under prefers-reduced-motion the first poster frame stays still.
 */
const reel = [
  { video: VIDEOS.conveyor, label: "Orders" },
  { video: VIDEOS.financeDesk, label: "Finance" },
  { video: VIDEOS.bottling, label: "Production" },
  { video: VIDEOS.laptops, label: "Sales" },
];
const SLIDE_MS = 6500;

const platforms = [
  "Dynamics 365 Business Central",
  "Copilot and agents",
  "Salesforce Sales Cloud",
  "Service Cloud",
  "Agentforce",
  "Shopify Connector",
  "EDI",
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const running = !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % reel.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [active, running]);

  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      v.muted = true;
      if (i === active && running) {
        v.play().catch(() => {});
      } else {
        v.pause();
        if (i !== active) v.currentTime = 0;
      }
    });
  }, [active, running]);

  return (
    <>
      <section
        className="relative mt-16 flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-brand-950 pt-24 text-canvas sm:pt-40 lg:h-[calc(100svh-4rem)] lg:min-h-[640px] lg:max-h-[920px] lg:pt-0"
        aria-labelledby="hero-title"
      >
        {/* The reel */}
        <div className="absolute inset-0" aria-hidden="true">
          {reel.map((r, i) => (
            <video
              key={r.video.src}
              ref={(el) => {
                vids.current[i] = el;
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
              src={r.video.src}
              poster={r.video.poster}
              muted
              loop
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              tabIndex={-1}
            />
          ))}
          {/* Scrim: heavy where the text sits, open where the footage is */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(var(--brand-950)/0.96)_0%,oklch(var(--brand-950)/0.88)_55%,oklch(var(--brand-950)/0.45)_80%,oklch(var(--brand-950)/0.3)_100%)] lg:bg-[linear-gradient(to_right,oklch(var(--brand-950)/0.92)_0%,oklch(var(--brand-950)/0.7)_38%,oklch(var(--brand-950)/0.1)_70%)]" />
        </div>

        <div className="container-wide relative w-full pb-32 lg:pb-40">
          <p className="flex items-center gap-3 text-caption font-medium text-brand-200">
            <span className="h-px w-8 bg-mark" aria-hidden="true" />
            <span><span className="hidden sm:inline">Microsoft Dynamics 365 </span>Business Central · Salesforce</span>
          </p>
          <h1
            id="hero-title"
            className="mt-5 max-w-[14ch] text-[clamp(2.5rem,6vw+0.75rem,5.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          >
            One system for finance, operations and sales
          </h1>
          <p className="mt-6 max-w-[48ch] text-body text-brand-100 sm:text-body-lg">
            Business Central and Salesforce implementation, integration and AI for growing companies across the United
            States, delivered start to finish by one team.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center rounded-md bg-canvas px-7 text-body font-semibold text-ink transition-colors duration-fast hover:bg-brand-100 active:bg-brand-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mark"
            >
              {CTA_LABEL}
            </Link>
            <a
              href={`tel:${CONTACT_PHONE_E164}`}
              className="inline-flex min-h-[44px] items-center text-body font-medium tabular text-brand-100 underline decoration-brand-400 underline-offset-4 hover:text-canvas hover:decoration-canvas focus-visible:outline-mark"
            >
              or call {CONTACT_PHONE}
            </a>
          </div>
        </div>

        {/* Reel progress and pause, above the wave */}
        {!reduced && (
          <div className="container-wide absolute inset-x-0 bottom-14 w-full z-10 flex items-center justify-end gap-3 sm:bottom-20">
            <ol className="flex gap-1.5" aria-label="Video clips">
              {reel.map((r, i) => (
                <li key={r.label} className="h-1 w-8 overflow-hidden rounded-full bg-canvas/25 sm:w-12">
                  <span className="sr-only">{r.label}{i === active ? " (playing)" : ""}</span>
                  <span
                    key={i === active ? `on-${active}` : `off-${i}`}
                    className={`block h-full origin-left bg-mark ${i < active ? "scale-x-100" : i === active ? "reel-bar" : "scale-x-0"}`}
                    style={i === active ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused" } : undefined}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-canvas/30 text-canvas transition-colors duration-fast hover:bg-canvas/15 active:bg-canvas/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark"
              aria-label={paused ? "Play background video" : "Pause background video"}
              aria-pressed={paused}
            >
              {paused ? (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
              )}
            </button>
          </div>
        )}

        {/* Curved bottom edge */}
        <svg className="absolute inset-x-0 bottom-0 h-12 w-full sm:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 52 C 240 8, 420 78, 720 44 C 1020 10, 1220 70, 1440 30 V80 H0 Z" className="fill-canvas" />
        </svg>
      </section>

      {/* What we work in: plain names, no logos (no partnership is implied) */}
      <section className="container-wide py-10 lg:py-12" aria-labelledby="platforms-title">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
          <h2 id="platforms-title" className="flex-none text-title text-ink">Platforms we work in</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-body text-ink-soft">
            {platforms.map((p, i) => (
              <li key={p} className="flex items-center gap-6">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-brand-400" aria-hidden="true" />}
                <span className={i === 0 ? "font-semibold text-ink" : ""}>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
