"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/videos";

/*
 * A looping, silent stock clip with optional animated overlays on top.
 * Plays only while on screen, never under prefers-reduced-motion, and has a pause
 * button (WCAG 2.2.2) that also freezes the overlay animations.
 */
export default function MediaStage({
  video,
  className = "",
  videoClassName = "",
  priority = false,
  label,
  controlClassName = "bottom-2 left-2",
  children,
}: {
  video: Video;
  className?: string;
  videoClassName?: string;
  priority?: boolean;
  /** What the overlay shows, for screen readers. */
  label?: string;
  /** Position classes for the pause button. */
  controlClassName?: string;
  children?: React.ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    const el = stage.current;
    const io = el ? new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 }) : null;
    if (el && io) io.observe(el);
    return () => {
      mq.removeEventListener("change", onChange);
      io?.disconnect();
    };
  }, []);

  const playing = inView && !userPaused && !reduced;

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  return (
    <div ref={stage} className={`stage ${/(^|\s)absolute(\s|$)/.test(className) ? "" : "relative"} ${className}`} data-playing={playing}>
      <video
        ref={vid}
        className={`absolute inset-0 h-full w-full object-cover ${videoClassName}`}
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-hidden="true"
        tabIndex={-1}
      />
      {label && <p className="sr-only">{label}</p>}
      {children && (
        <div className="absolute inset-0" aria-hidden="true">
          {children}
        </div>
      )}
      {!reduced && (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className={`absolute ${controlClassName} z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/55 text-canvas transition-colors duration-fast hover:bg-ink/75 active:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark`}
          aria-label={userPaused ? "Play video" : "Pause video"}
          aria-pressed={userPaused}
        >
          {userPaused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
          )}
        </button>
      )}
    </div>
  );
}
