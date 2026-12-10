"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type W = Window & { __emsLenis?: Lenis };

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Only use Lenis smooth wheel on desktop fine pointers; mobile touchscreens use native 60/120fps scrolling
    if (!window.matchMedia("(pointer: fine)").matches) return;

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

  useEffect(() => {
    const lenis = (window as W).__emsLenis;
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      if (lenis) setTimeout(() => lenis.scrollTo(hash, { offset: -80 }), 150);
      else document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
