"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });
}

/** Fires once the preloader has finished (or immediately if it already did). */
export function onSiteReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & { __emsReady?: boolean };
  if (w.__emsReady) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("ems:ready", handler, { once: true });
  return () => window.removeEventListener("ems:ready", handler);
}

export { gsap, ScrollTrigger, Flip, useGSAP };
