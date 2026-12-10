"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const w = window as Window & { __emsReady?: boolean; __emsLenis?: { stop(): void; start(): void } };
      const finish = () => {
        w.__emsReady = true;
        window.dispatchEvent(new Event("ems:ready"));
        w.__emsLenis?.start();
        setDone(true);
      };

      if (sessionStorage.getItem("ems-loaded")) {
        finish();
        return;
      }
      sessionStorage.setItem("ems-loaded", "1");
      w.__emsLenis?.stop();

      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });
      tl.from(".pl-logo", { scale: 0.7, opacity: 0, duration: 0.5, ease: "back.out(1.6)" })
        .from(".pl-line", { scaleX: 0, duration: 0.85, ease: "power2.inOut" }, "<")
        .to(
          counter,
          {
            v: 100,
            duration: 0.85,
            ease: "power2.inOut",
            onUpdate: () => {
              const el = root.current?.querySelector(".pl-count");
              if (el) el.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          "<",
        )
        .from(".pl-slogan span", { yPercent: 120, stagger: 0.04, duration: 0.45 }, "-=0.65")
        .to(".pl-content", { opacity: 0, y: -24, duration: 0.3, ease: "power2.in" }, "+=0.05")
        .to(".pl-panel", { yPercent: -100, stagger: 0.04, duration: 0.55, ease: "power4.inOut" }, "-=0.08");
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[999] pointer-events-auto" aria-hidden>
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="pl-panel h-full flex-1 bg-ink" />
        ))}
      </div>
      <div className="pl-content absolute inset-0 flex flex-col items-center justify-center gap-6 text-cream">
        <div className="pl-logo relative h-24 w-24 overflow-hidden rounded-3xl bg-white sm:h-28 sm:w-28">
          <Image src="/brand/logo.jpg" alt="EMS" fill sizes="112px" className="object-cover" preload />
        </div>
        <div className="pl-line h-px w-48 origin-right bg-wood sm:w-56" />
        <div className="pl-slogan en flex gap-3 overflow-hidden text-xs text-sand">
          {"Finishing Today . Living Tomorrow".split(" ").map((w, i) => (
            <span key={i} className="inline-block">
              {w}
            </span>
          ))}
        </div>
        <div className="pl-count en absolute bottom-8 left-8 text-5xl font-light text-white/80 md:text-8xl">000</div>
      </div>
    </div>
  );
}
