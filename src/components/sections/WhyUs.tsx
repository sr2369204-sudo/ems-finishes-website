"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { whyUs, team, brands } from "@/data/site";
import SectionHeading from "../SectionHeading";

export default function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".wu-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.85,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".wu-grid", start: "top 85%" },
        },
      );
      gsap.fromTo(
        ".tm-card",
        { scale: 0.94, y: 40, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.85,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".tm-grid", start: "top 85%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white py-28 md:py-40">
      <div className="mx-auto w-[min(1320px,92%)]">
        <SectionHeading
          center
          eyebrow="ليه تختار EMS؟"
          title="الفرق في التفاصيل والالتزام"
          desc="مش مجرد تشطيب — إحنا بنبني علاقة ثقة طويلة الأمد مع كل عميل."
        />

        <div className="wu-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title} className="wu-card">
              <div className="group h-full rounded-[2rem] border border-ink/10 bg-cream p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-ink hover:text-white">
                <span className="en mb-6 inline-block text-3xl font-bold text-wood">0{i + 1}</span>
                <h3 className="text-xl font-extrabold">{w.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted transition-colors group-hover:text-white/70">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="mt-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-3 text-sm font-bold text-brown">
                <span className="h-px w-10 bg-brown" /> فريق العمل
              </p>
              <h3 className="text-3xl font-extrabold text-ink md:text-5xl">مهندسون ومصممون بخبرة حقيقية</h3>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted">
              إشراف هندسي كامل في كل مرحلة من التصميم المعماري والتنفيذي حتى التسليم النهائي.
            </p>
          </div>

          {team.length > 0 ? (
            <div className="tm-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <div key={m.name} className="tm-card rounded-3xl border border-ink/10 bg-cream p-7 text-center">
                  <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-brown text-2xl font-extrabold text-white shadow-lg shadow-brown/25">
                    {m.name.split(" ")[1]?.[0] ?? m.name[0]}
                  </div>
                  <h4 className="text-lg font-extrabold text-ink">{m.name}</h4>
                  <p className="mt-1 text-sm text-muted">{m.role}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="tm-grid rounded-[2rem] border border-dashed border-brown/35 bg-cream p-10 text-center md:p-14">
              <span className="inline-block rounded-full bg-brown px-5 py-1.5 text-xs font-bold text-white">قريباً</span>
              <h4 className="mt-4 text-2xl font-extrabold text-ink">فريق عمل EMS</h4>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
                جاري تجهيز ورفع ملفات وصور مهندسي وفريق عمل شركة EMS.
              </p>
            </div>
          )}
        </div>

        {/* Material Brands */}
        <div className="mt-24 rounded-[2rem] border border-ink/10 bg-cream px-8 py-10">
          <p className="mb-6 text-center text-sm font-bold text-brown">نستخدم خامات أصلية من أشهر العلامات العالمية والمحلية</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {brands.map((b) => (
              <span key={b} className="en text-sm font-bold text-charcoal/60 transition hover:text-brown md:text-base">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
