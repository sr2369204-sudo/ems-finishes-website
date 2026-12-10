"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP, onSiteReady } from "@/lib/gsap";
import { IMG, company } from "@/data/site";
import SplitWords from "../SplitWords";
import Magnetic from "../Magnetic";

const HERO_BADGES = [
  { v: "+12", l: "سنة خبرة" },
  { v: "+450", l: "مشروع منفّذ" },
  { v: "100%", l: "تسليم ع المفتاح" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next && v.paused) v.play();
    setMuted(next);
  };

  useGSAP(
    () => {
      let played = false;
      const playIntro = () => {
        if (played) return;
        played = true;
        gsap
          .timeline()
          .fromTo(".h-img", { scale: 1.15 }, { scale: 1.04, duration: 1.6, ease: "power3.out" })
          .fromTo(".h-line", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, "<+0.1")
          .fromTo(
            "h1 .word-inner",
            { yPercent: 110, rotate: -2 },
            { yPercent: 0, rotate: 0, stagger: 0.06, duration: 0.9, ease: "power4.out", clearProps: "transform" },
            "<+0.05",
          )
          .fromTo(
            ".h-fade",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, clearProps: "transform,opacity" },
            "-=0.55",
          )
          .fromTo(
            ".h-pill",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, stagger: 0.06, duration: 0.6, ease: "back.out(1.3)", clearProps: "transform,opacity" },
            "-=0.45",
          )
          .fromTo(
            ".h-card",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", clearProps: "transform,opacity" },
            "-=0.45",
          )
          .fromTo(".h-giant-in", { xPercent: 14, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<-0.3");
      };

      const off = onSiteReady(playIntro);
      // Safety fallback: never allow Hero to stay un-animated if event already fired or lagged
      const fallback = window.setTimeout(playIntro, 1800);

      // Ambient motion + scroll parallax on desktop only (saves mobile GPU)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(".h-float", { y: -10, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".h-scroll-dot", { y: 14, repeat: -1, yoyo: true, duration: 1, ease: "sine.inOut" });

        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".h-img-wrap", { yPercent: 22, ease: "none", scrollTrigger: st });
        gsap.to(".h-content", { yPercent: -24, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "75% top" } });
        gsap.to(".h-giant", { xPercent: -22, ease: "none", scrollTrigger: st });
        gsap.to(".h-card", { rotate: -6, yPercent: -45, ease: "none", scrollTrigger: st });
      });

      return () => {
        off();
        window.clearTimeout(fallback);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className="grain relative min-h-[100svh] overflow-hidden bg-ink text-white flex items-center">
      {/* Background image */}
      <div className="h-reveal absolute inset-0">
        <div className="h-img-wrap absolute inset-0">
          <Image src={IMG.realReception1} alt="تشطيب داخلي فاخر من تنفيذ EMS" fill preload fetchPriority="high" sizes="100vw" className="h-img object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-ink/95 via-ink/75 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55" />
      </div>

      {/* Decorative architectural grid lines */}
      <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto w-[min(1320px,92%)]">
        <div className="h-line h-px w-full origin-right bg-gradient-to-l from-sand/40 via-white/10 to-transparent" />
      </div>

      {/* Giant outline watermark */}
      <div className="h-giant en text-outline pointer-events-none absolute bottom-20 left-0 hidden whitespace-nowrap text-[16vw] font-bold leading-none tracking-tight md:block">
        <span className="h-giant-in inline-block">FINISHING TODAY</span>
      </div>

      <div className="h-content relative z-10 mx-auto w-[min(1320px,92%)] pb-14 pt-28 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Main Copy */}
          <div className="lg:col-span-7">
            <div className="h-fade mb-5 inline-flex items-center gap-2.5 rounded-full border border-sand/30 bg-ink/60 px-4 py-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sand" />
              <span className="en text-[10px] font-bold text-sand sm:text-xs">EMS · Finishes & Decorations</span>
            </div>

            <SplitWords
              as="h1"
              text={"نصمّم المساحة\nوننفّذ الحلم"}
              className="text-[2.85rem] font-extrabold leading-[1.22] sm:text-6xl lg:text-[6.8rem]"
            />

            <p className="h-fade mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              {company.description}
            </p>

            {/* CTA Buttons */}
            <div className="h-fade mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Magnetic>
                <Link
                  href="/#contact"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-brown px-7 py-4 text-sm font-bold shadow-xl shadow-brown/30 transition hover:bg-wood sm:w-auto sm:px-8 sm:text-base"
                >
                  اطلب معاينة مجانية
                  <span className="transition-transform duration-500 group-hover:-translate-x-2">←</span>
                </Link>
              </Magnetic>
              <Link
                href="/projects"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold backdrop-blur-sm transition hover:bg-white hover:text-ink sm:w-auto sm:px-8 sm:text-base"
              >
                شاهد مشروعاتنا
              </Link>
            </div>

            {/* Trust Stats Pills */}
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:max-w-md sm:gap-3">
              {HERO_BADGES.map((b) => (
                <div
                  key={b.l}
                  className="h-pill rounded-2xl border border-white/10 bg-ink/55 px-3 py-3 text-center"
                >
                  <p className="en text-lg font-extrabold tracking-normal text-sand sm:text-xl">{b.v}</p>
                  <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">{b.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Live Auto-Playing 9:16 Hero Reel Card with frosted glass footer */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="h-card h-float w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-md sm:max-w-[310px] lg:max-w-[330px]">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.45rem] bg-ink">
                <video
                  ref={videoRef}
                  src="/videos/ems-reel.mp4"
                  poster={IMG.realReception1}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onClick={toggleSound}
                  className="h-full w-full cursor-pointer object-cover"
                />
                <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-[10px] font-bold text-sand backdrop-blur-sm">
                  تنفيذ حقيقي · EMS
                </span>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
                  className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-sand/50 bg-ink/80 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-brown"
                >
                  <span>{muted ? "🔇" : "🔊"}</span>
                  <span>{muted ? "تشغيل الصوت" : "الصوت شغّال"}</span>
                </button>
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3.5">
                <div>
                  <p className="text-sm font-extrabold text-white sm:text-base">تشطيب شقة ومطبخ مودرن</p>
                  <p className="text-xs text-white/70">ألترا لوكس · تسليم على المفتاح</p>
                </div>
                <Link
                  href="/projects/ems-luxury-apartment"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand font-bold text-ink transition hover:scale-105"
                  data-cursor="شوف"
                >
                  ↖
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator (desktop) */}
      <div className="absolute bottom-6 right-1/2 z-10 hidden translate-x-1/2 flex-col items-center gap-2 text-[10px] text-white/60 lg:flex">
        <div className="flex h-11 w-6 justify-center rounded-full border border-white/40 pt-2">
          <span className="h-scroll-dot h-2 w-1 rounded-full bg-sand" />
        </div>
        <span className="en">Scroll</span>
      </div>
    </section>
  );
}
