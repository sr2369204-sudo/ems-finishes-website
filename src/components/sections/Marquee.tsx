"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Infinite marquee whose speed & direction react to scroll velocity. */
export default function Marquee({
  items,
  dark = false,
  speed = 40,
}: {
  items: string[];
  dark?: boolean;
  speed?: number;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current!.querySelector<HTMLElement>(".mq-track")!;
      const loop = gsap.to(track, { xPercent: 50, ease: "none", duration: speed, repeat: -1, force3D: true });
      loop.totalTime(speed * 500);

      // Velocity reaction on desktop only so mobile scrolling stays locked at 60fps
      if (!window.matchMedia("(pointer: fine)").matches) return;
      let dir = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          dir = self.direction;
          const v = Math.min(Math.abs(self.getVelocity()) / 250, 5);
          gsap.to(loop, {
            timeScale: dir * (1 + v),
            duration: 0.25,
            overwrite: true,
            onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.2 }),
          });
        },
      });
    },
    { scope: root },
  );

  const row = [...items, ...items];
  return (
    <div
      ref={root}
      dir="ltr"
      className={`overflow-hidden border-y py-7 ${dark ? "border-white/10 bg-ink text-white" : "border-ink/10 bg-cream text-ink"}`}
    >
      <div className="mq-track flex w-max -translate-x-1/2">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center whitespace-nowrap px-8 text-3xl font-extrabold md:text-5xl">
                <span className={i % 2 ? (dark ? "text-outline" : "text-outline-dark") : ""}>{t}</span>
                <span className="mr-16 inline-block h-3 w-3 rotate-45 bg-wood" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
