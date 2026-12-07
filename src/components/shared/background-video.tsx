"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { brand } from "@/data/images";
import { prefersLightMedia } from "@/lib/connection";

interface BackgroundVideoProps {
  src?: string;
  poster?: string;
  /** Classes for the tint laid over the film, so text on top stays legible. */
  tintClassName?: string;
  className?: string;
}

/**
 * A muted, looping film for the back of a section. It is not fetched until
 * the section comes within a screen of the viewport — most of these sit at
 * the foot of the page, and most visitors are on mobile data — then fades in
 * once it can play. Whatever is painted beneath shows until then, and under
 * reduced motion the film is never loaded at all.
 */
export function BackgroundVideo({
  src = brand.heroVideo,
  poster = brand.heroPoster,
  tintClassName = "bg-brand-900/45",
  className,
}: BackgroundVideoProps) {
  const reduceMotion = useReducedMotion();
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const [near, setNear] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const el = wrapperRef.current;
    if (!el || reduceMotion || prefersLightMedia()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const fade = cn(
    "absolute inset-0 transition-opacity duration-[1600ms] ease-luxe",
    ready ? "opacity-100" : "opacity-0",
  );

  return (
    <div ref={wrapperRef} className={cn("absolute inset-0", className)} aria-hidden>
      {near && !reduceMotion ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          onError={() => setReady(false)}
          className={cn(fade, "h-full w-full object-cover")}
        />
      ) : null}
      <div className={cn(fade, tintClassName)} />
    </div>
  );
}
