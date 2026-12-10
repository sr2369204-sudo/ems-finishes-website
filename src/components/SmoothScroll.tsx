"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type W = Window & { __emsLenis?: Lenis };

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 } });
    (window as W).__emsLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as W).__emsLenis;
    };
  }, []);

  // on route change: jump to top (or hash) and recalc triggers
  useEffect(() => {
    const lenis = (window as W).__emsLenis;
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      setTimeout(() => lenis?.scrollTo(hash, { offset: -80 }), 150);
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
