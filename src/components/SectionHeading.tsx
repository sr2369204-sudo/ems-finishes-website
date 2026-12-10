"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitWords from "./SplitWords";

/** Reusable section heading: eyebrow + split-word title that reveals on scroll. */
export default function SectionHeading({
  eyebrow,
  title,
  desc,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  light?: boolean;
  center?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 82%" } });
      tl.from(".sh-eyebrow", { opacity: 0, x: 30, duration: 0.7 })
        .from(".sh-title .word-inner", { yPercent: 115, rotate: -4, stagger: 0.06, duration: 1, ease: "power4.out" }, "-=0.4")
        .from(".sh-desc", { opacity: 0, y: 20, duration: 0.8 }, "-=0.6");
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`mb-14 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <div className={`sh-eyebrow mb-4 flex items-center gap-3 text-sm font-bold ${center ? "justify-center" : ""} ${light ? "text-sand" : "text-brown"}`}>
        <span className={`h-px w-10 ${light ? "bg-sand" : "bg-brown"}`} />
        {eyebrow}
      </div>
      <SplitWords
        as="h2"
        text={title}
        className={`sh-title text-4xl font-extrabold leading-[1.35] md:text-6xl ${light ? "text-white" : "text-ink"}`}
      />
      {desc && <p className={`sh-desc mt-5 text-lg leading-8 ${light ? "text-white/60" : "text-muted"}`}>{desc}</p>}
    </div>
  );
}
