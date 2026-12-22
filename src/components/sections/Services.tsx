"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { services } from "@/data/site";
import SplitWords from "../SplitWords";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [mobileCount, setMobileCount] = useState(3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pinned horizontal scroll (RTL → content overflows to the left, so move x positive)
      mm.add("(min-width: 1024px)", () => {
        const track = root.current?.querySelector<HTMLElement>(".sv-track");
        const bar = root.current?.querySelector<HTMLElement>(".sv-progress");
        if (!track) return;
        const setBar = bar ? gsap.quickSetter(bar, "scaleX") : null;
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => dist(),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".sv-pin",
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: setBar ? (self) => setBar(self.progress) : undefined,
          },
        });

        gsap.utils.toArray<HTMLElement>(".sv-card-desk").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".sv-img"),
            { xPercent: 12 },
            {
              xPercent: -12,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "right right", end: "left left", scrub: true },
            },
          );
        });
      });

      gsap.from(".sv-head .word-inner", {
        yPercent: 115,
        stagger: 0.06,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: ".sv-head", start: "top 82%" },
      });
    },
    { scope: root },
  );

  // Animate newly revealed mobile card when clicking "اعرض المزيد"
  useGSAP(
    () => {
      if (mobileCount <= 3) return;
      const cards = root.current?.querySelectorAll<HTMLElement>(".sv-card-mob");
      const last = cards?.[cards.length - 1];
      if (last) {
        gsap.fromTo(
          last,
          { opacity: 0, y: 36, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" },
        );
      }
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [mobileCount] },
  );

  const hasMore = mobileCount < services.length;

  return (
    <section ref={root} id="services" className="relative bg-ink text-white">
      <div className="sv-pin relative flex flex-col justify-center overflow-hidden py-20 lg:h-screen lg:py-0">
        <div className="mx-auto mb-10 flex w-[min(1320px,92%)] flex-wrap items-end justify-between gap-6 lg:mb-12">
          <div className="sv-head">
            <p className="mb-3 flex items-center gap-3 text-sm font-bold text-sand">
              <span className="h-px w-10 bg-sand" /> خدماتنا
            </p>
            <SplitWords as="h2" text="حلول متكاملة تحت سقف واحد" className="text-3xl font-extrabold leading-[1.35] sm:text-4xl md:text-6xl" />
          </div>
          <div className="hidden w-64 lg:block">
            <div className="mb-2 flex justify-between text-xs text-white/50">
              <span className="en">01</span>
              <span className="en">{String(services.length).padStart(2, "0")}</span>
            </div>
            <div className="h-px w-full bg-white/15">
              <div className="sv-progress h-full origin-right scale-x-0 bg-sand" />
            </div>
          </div>
        </div>

        {/* Desktop: Pinned Horizontal Track (all 9) */}
        <div className="sv-track hidden w-max flex-row gap-8 px-[4%] lg:flex">
          {services.map((s) => (
            <article
              key={s.slug}
              data-cursor="EMS"
              className="sv-card-desk group relative flex h-[60vh] w-[34vw] min-w-[420px] shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] border border-white/10"
            >
              {s.image ? (
                <div className="absolute inset-0 overflow-hidden">
                  <div className="sv-img absolute -inset-x-[15%] inset-y-0">
                    <Image src={s.image} alt={s.title} fill loading="eager" sizes="40vw" className="object-cover transition duration-[1.4s] group-hover:scale-110" />
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brown-dark/60 via-ink to-ink">
                  <span className="rounded-full border border-sand/35 bg-ink/70 px-5 py-2 text-xs font-bold text-sand">
                    صور الأعمال قريباً
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10 transition duration-700 group-hover:via-brown-dark/70" />
              <span className="en absolute left-8 top-6 text-7xl font-bold tracking-tight text-white/15 transition duration-700 group-hover:text-sand/70">
                {s.no}
              </span>
              <div className="relative p-10">
                <p className="en mb-2 text-[11px] text-sand">{s.en}</p>
                <h3 className="mb-3 text-3xl font-extrabold">{s.title}</h3>
                <p className="mb-6 leading-8 text-white/70">{s.short}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full border border-white/20 bg-ink/65 px-4 py-1.5 text-xs">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <div className="w-[10vw] shrink-0" />
        </div>

        {/* Mobile: Show 3 initially + "اعرض المزيد" bar revealing +1 each tap */}
        <div className="mx-auto w-[min(1320px,92%)] lg:hidden">
          <div className="grid gap-4 sm:grid-cols-2">
            {services.slice(0, mobileCount).map((s) => (
              <article
                key={s.slug}
                className="sv-card-mob relative flex h-[320px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10"
              >
                {s.image ? (
                  <Image src={s.image} alt={s.title} fill loading="eager" sizes="(max-width:640px) 92vw, 46vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-start justify-end bg-gradient-to-br from-brown-dark/55 via-ink to-ink p-5">
                    <span className="rounded-full border border-sand/35 bg-ink/80 px-4 py-1 text-[11px] font-bold text-sand">
                      صور الأعمال قريباً
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/15" />
                <span className="en absolute left-5 top-4 text-5xl font-bold text-white/15">{s.no}</span>
                <div className="relative p-6">
                  <p className="en mb-1 text-[10px] text-sand">{s.en}</p>
                  <h3 className="mb-2 text-xl font-extrabold">{s.title}</h3>
                  <p className="mb-4 text-sm leading-7 text-white/75">{s.short}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full border border-white/20 bg-ink/70 px-3 py-1 text-[11px]">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Progressive Show More Bar */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-sand transition-all duration-500"
                style={{ width: `${(mobileCount / services.length) * 100}%` }}
              />
            </div>

            {hasMore ? (
              <button
                onClick={() => setMobileCount((c) => Math.min(c + 1, services.length))}
                className="flex w-full max-w-xs items-center justify-center gap-3 rounded-full border border-sand/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition active:scale-95 hover:bg-brown hover:border-brown"
              >
                <span>اعرض المزيد</span>
                <span className="rounded-full bg-brown/80 px-2.5 py-0.5 text-xs text-sand">
                  {mobileCount} / {services.length}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setMobileCount(3)}
                className="rounded-full border border-white/20 px-6 py-2.5 text-xs font-bold text-white/70 transition hover:text-white"
              >
                عرض أقل ↑
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
