"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { processSteps } from "@/data/site";
import SectionHeading from "../SectionHeading";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Animated vertical line on scroll
      gsap.fromTo(
        ".pr-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".pr-list", start: "top 75%", end: "bottom 65%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>(".pr-step").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative overflow-hidden bg-cream py-28 md:py-40">
      <div className="mx-auto w-[min(1320px,92%)]">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionHeading
              eyebrow="خطوات العمل"
              title={"من أول معاينة\nحتى تسليم المفتاح"}
              desc="منهجية هندسية واضحة تضمنلك جودة التنفيذ والالتزام الكامل بالجدول الزمني والميزانية المتفق عليها."
            />
            <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
              <p className="en text-xs font-bold text-brown">EMS Guarantee</p>
              <p className="mt-2 text-lg font-bold text-ink">تقارير أسبوعية بالصور والفيديو</p>
              <p className="mt-2 text-sm leading-7 text-muted">
                تقدر تتابع مشروعك من أي مكان في العالم لحظة بلحظة مع المهندس المسؤول عن الموقع.
              </p>
            </div>
          </div>

          <div className="pr-list relative lg:col-span-7">
            {/* Progress Track */}
            <div className="absolute bottom-6 right-7 top-6 w-px bg-ink/10">
              <div className="pr-line h-full w-full origin-top bg-brown" />
            </div>

            <div className="space-y-8">
              {processSteps.map((step, i) => (
                <div key={step.title} className="pr-step relative flex gap-6 pr-2 md:gap-8">
                  <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-brown/25 bg-white font-display text-lg font-bold text-brown shadow-sm">
                    0{i + 1}
                  </div>
                  <div className="flex-1 rounded-3xl border border-ink/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-wood hover:shadow-xl">
                    <h3 className="text-xl font-extrabold text-ink">{step.title}</h3>
                    <p className="mt-2 leading-8 text-muted">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
