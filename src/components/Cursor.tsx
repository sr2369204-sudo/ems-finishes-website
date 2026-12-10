"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Custom cursor: small dot + lagging ring that grows over links/buttons/[data-cursor]. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 1 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.15 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.15 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });

    const move = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      if (!t) {
        gsap.to(ring.current, { scale: 1, backgroundColor: "rgba(176,138,99,0)", duration: 0.3 });
        if (label.current) label.current.textContent = "";
        return;
      }
      const text = t.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, {
        scale: text ? 2.6 : 1.6,
        backgroundColor: text ? "rgba(122,85,53,.9)" : "rgba(176,138,99,.15)",
        duration: 0.3,
      });
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  });

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[998] hidden h-10 w-10 items-center justify-center rounded-full border border-wood opacity-0 mix-blend-normal md:flex"
      >
        <span ref={label} className="text-[6px] font-bold text-white" />
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[998] hidden h-1.5 w-1.5 rounded-full bg-brown opacity-0 md:block" />
    </>
  );
}
