"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { packages } from "@/data/site";
import SectionHeading from "../SectionHeading";

export default function Packages() {
  const root = useRef<HTMLElement>(null);
  const [mobTab, setMobTab] = useState(1); // Default to Super Lux (most popular)

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          ".pk-card",
          { y: 100, opacity: 0, rotateX: -20, transformOrigin: "50% 100%" },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.14,
            duration: 1.1,
            ease: "power4.out",
            clearProps: "opacity",
            scrollTrigger: { trigger: ".pk-grid", start: "top 82%" },
          },
        );

        // 3D tilt on hover (desktop fine pointer)
        if (!window.matchMedia("(pointer: fine)").matches) return;
        const cards = gsap.utils.toArray<HTMLElement>(".pk-card");
        const cleanups = cards.map((card) => {
          const rx = gsap.quickTo(card, "rotateX", { duration: 0.6 });
          const ry = gsap.quickTo(card, "rotateY", { duration: 0.6 });
          const move = (e: MouseEvent) => {
            const r = card.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 10);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          card.addEventListener("mousemove", move);
          card.addEventListener("mouseleave", leave);
          return () => {
            card.removeEventListener("mousemove", move);
            card.removeEventListener("mouseleave", leave);
          };
        });
        return () => cleanups.forEach((c) => c());
      });
    },
    { scope: root },
  );

  // Smooth GSAP transition when switching mobile package tab
  useGSAP(
    () => {
      const card = root.current?.querySelector(".pk-mob-card");
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" },
      );
    },
    { scope: root, dependencies: [mobTab] },
  );

  const activePkg = packages[mobTab];

  return (
    <section ref={root} id="packages" className="relative py-20 md:py-36">
      <div className="mx-auto w-[min(1320px,92%)]">
        <SectionHeading
          center
          eyebrow="باقات التشطيبات"
          title="اختار الباقة اللي تناسبك"
          desc="أسعار واضحة للمتر شاملة الخامات والمصنعية والإشراف الهندسي — والسعر النهائي بيتحدد بعد المعاينة."
        />

        {/* Mobile: Sleek Segmented Switcher + Focused Card */}
        <div className="lg:hidden">
          <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-ink/10 bg-white p-1.5 shadow-sm">
            {packages.map((p, idx) => {
              const on = mobTab === idx;
              return (
                <button
                  key={p.en}
                  onClick={() => setMobTab(idx)}
                  className={`relative rounded-xl px-2 py-3 text-center text-xs font-extrabold transition-all duration-300 ${
                    on ? "bg-ink text-white shadow-md" : "text-charcoal/70 hover:text-ink"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brown px-2 py-0.5 text-[9px] text-white">
                      الأكثر طلباً
                    </span>
                  )}
                  <span className="block">{p.name.replace("الباقة ", "").replace("باقة ", "")}</span>
                </button>
              );
            })}
          </div>

          <div
            className={`pk-mob-card rounded-[2rem] p-7 shadow-xl ${
              activePkg.featured ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-6">
              <div>
                <p className={`en text-[11px] font-bold ${activePkg.featured ? "text-sand" : "text-brown"}`}>{activePkg.en}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{activePkg.name}</h3>
              </div>
              <div className="text-left">
                <span className="block text-[11px] opacity-60">تبدأ من</span>
                <span className="en text-3xl font-extrabold tracking-normal">{activePkg.price}</span>
                <span className="block text-[11px] opacity-60">{activePkg.unit}</span>
              </div>
            </div>

            <ul className="my-6 space-y-3">
              {activePkg.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${
                      activePkg.featured ? "bg-brown text-white" : "bg-cream text-brown"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={activePkg.featured ? "text-white/85" : "text-charcoal"}>{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/#contact"
              className={`block rounded-full py-4 text-center text-sm font-bold transition ${
                activePkg.featured ? "bg-brown text-white hover:bg-wood" : "bg-ink text-white hover:bg-brown"
              }`}
            >
              اطلب عرض سعر للباقة
            </Link>
          </div>
        </div>

        {/* Desktop: 3-Column Comparison Grid with 3D Tilt */}
        <div className="pk-grid hidden gap-6 [perspective:1400px] lg:grid lg:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.en}
              className={`pk-card relative flex flex-col rounded-[2rem] p-9 [transform-style:preserve-3d] ${
                p.featured ? "bg-ink text-white shadow-[0_40px_80px_-20px_rgba(94,64,39,.6)] -translate-y-6" : "border border-ink/10 bg-white"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-4 right-9 rounded-full bg-brown px-5 py-1.5 text-xs font-bold text-white">الأكثر طلباً</span>
              )}
              <p className={`en text-xs ${p.featured ? "text-sand" : "text-brown"}`}>{p.en}</p>
              <h3 className="mt-2 text-2xl font-extrabold">{p.name}</h3>
              <div className="my-8 flex items-baseline gap-2 [transform:translateZ(40px)]">
                <span className="text-sm opacity-60">تبدأ من</span>
                <span className="en text-5xl font-bold tracking-normal">{p.price}</span>
                <span className="text-sm opacity-60">{p.unit}</span>
              </div>
              <ul className="mb-10 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px]">
                    <span
                      className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${
                        p.featured ? "bg-brown text-white" : "bg-cream text-brown"
                      }`}
                    >
                      ✓
                    </span>
                    <span className={p.featured ? "text-white/80" : "text-charcoal"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                className={`mt-auto rounded-full py-4 text-center font-bold transition ${
                  p.featured ? "bg-brown text-white hover:bg-wood" : "border border-ink/15 hover:bg-ink hover:text-white"
                }`}
              >
                اطلب عرض سعر
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
