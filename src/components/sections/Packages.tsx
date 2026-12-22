"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { supervisionPlans } from "@/data/site";
import SectionHeading from "../SectionHeading";

const TAB_LABELS = ["إشراف وتنفيذ", "تصميم وإشراف", "إدارة للمغتربين"];

export default function Packages() {
  const root = useRef<HTMLElement>(null);
  const [mobTab, setMobTab] = useState(1); // Default to Design & Build (most requested)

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

  // Smooth GSAP transition when switching mobile tab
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

  const activePlan = supervisionPlans[mobTab];

  return (
    <section ref={root} id="supervision" className="relative py-20 md:py-36">
      <div className="mx-auto w-[min(1320px,92%)]">
        <SectionHeading
          center
          eyebrow="نظام العمل · Cost-Plus"
          title="نشتغل بنظام نسبة الإشراف الهندسي"
          desc="بدون باقات مقفولة ولا هوامش ربح خفية — بتدفع التكلفة الفعلية للخامات والمصنعيات بالفواتير الأصلية + نسبة إشراف هندسي واضحة في العقد."
        />

        {/* Quick Cost-Plus Advantage Strip */}
        <div className="mb-12 grid gap-3 sm:grid-cols-3">
          {[
            { t: "100% فواتير أصلية", d: "كل خامة بتتجاب بسعر السوق الحقيقي بدون أي زيادة." },
            { t: "حرية اختيار كاملة", d: "بتختار ذوقك وخاماتك بنفسك من غير قيود باقة ثابتة." },
            { t: "كشف حساب أسبوعي", d: "بتعرف كل جنيه اتصرف فين وإمتى أول بأول." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-brown/20 bg-white px-5 py-4 text-center shadow-sm">
              <p className="text-sm font-extrabold text-brown">{b.t}</p>
              <p className="mt-1 text-xs text-muted">{b.d}</p>
            </div>
          ))}
        </div>

        {/* Mobile: Sleek Segmented Switcher + Focused Card */}
        <div className="lg:hidden">
          <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-ink/10 bg-white p-1.5 shadow-sm">
            {supervisionPlans.map((p, idx) => {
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
                  <span className="block">{TAB_LABELS[idx]}</span>
                </button>
              );
            })}
          </div>

          <div
            className={`pk-mob-card rounded-[2rem] p-7 shadow-xl ${
              activePlan.featured ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"
            }`}
          >
            <div className="border-b border-current/10 pb-6">
              <p className={`en text-[11px] font-bold ${activePlan.featured ? "text-sand" : "text-brown"}`}>{activePlan.en}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{activePlan.name}</h3>
              <span
                className={`mt-3 inline-block rounded-full px-4 py-1 text-xs font-bold ${
                  activePlan.featured ? "bg-brown text-white" : "bg-cream text-brown"
                }`}
              >
                {activePlan.badge}
              </span>
              <p className={`mt-2 text-xs ${activePlan.featured ? "text-white/70" : "text-muted"}`}>{activePlan.sub}</p>
            </div>

            <ul className="my-6 space-y-3">
              {activePlan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${
                      activePlan.featured ? "bg-brown text-white" : "bg-cream text-brown"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={activePlan.featured ? "text-white/85" : "text-charcoal"}>{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/#contact"
              className={`block rounded-full py-4 text-center text-sm font-bold transition ${
                activePlan.featured ? "bg-brown text-white hover:bg-wood" : "bg-ink text-white hover:bg-brown"
              }`}
            >
              احجز معاينة واعرف نسبة الإشراف
            </Link>
          </div>
        </div>

        {/* Desktop: 3-Column Comparison Grid with 3D Tilt */}
        <div className="pk-grid hidden gap-6 [perspective:1400px] lg:grid lg:grid-cols-3">
          {supervisionPlans.map((p) => (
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
              <div className="my-7 [transform:translateZ(40px)]">
                <span
                  className={`inline-block rounded-full px-4 py-1.5 text-sm font-extrabold ${
                    p.featured ? "bg-brown text-white" : "bg-cream text-brown"
                  }`}
                >
                  {p.badge}
                </span>
                <p className={`mt-2.5 text-sm ${p.featured ? "text-white/70" : "text-muted"}`}>{p.sub}</p>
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
                احجز معاينة واعرف نسبة الإشراف
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
