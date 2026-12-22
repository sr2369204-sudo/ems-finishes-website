"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { testimonials, faqs } from "@/data/site";
import SectionHeading from "../SectionHeading";

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".ts-card", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        scrollTrigger: { trigger: ".ts-grid", start: "top 84%" },
      });
      gsap.from(".fq-item", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        scrollTrigger: { trigger: ".fq-list", start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="testimonials" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto w-[min(1320px,92%)]">
        <SectionHeading
          center
          eyebrow="آراء عملائنا"
          title="ثقة عملائنا هي أكبر رصيد لينا"
        />

        {testimonials.length > 0 ? (
          <div className="ts-grid grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <div key={t.name} className="ts-card flex flex-col justify-between rounded-[2rem] border border-ink/10 bg-white p-8 shadow-sm">
                <div>
                  <div className="mb-4 text-sm tracking-widest text-wood">★★★★★</div>
                  <p className="text-[15px] leading-8 text-charcoal">“{t.text}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brown font-bold text-white">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-ink">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="ts-grid mx-auto max-w-2xl rounded-[2rem] border border-dashed border-brown/35 bg-white p-10 text-center shadow-sm md:p-14">
            <span className="inline-block rounded-full bg-brown px-5 py-1.5 text-xs font-bold text-white">قريباً</span>
            <h3 className="mt-4 text-2xl font-extrabold text-ink">آراء وتقييمات عملائنا</h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              جاري توثيق ورفع آراء وتجارب عملاء EMS الحقيقية قريباً.
            </p>
          </div>
        )}

        {/* FAQ */}
        <div className="mx-auto mt-28 max-w-3xl">
          <SectionHeading center eyebrow="أسئلة شائعة" title="إجابات سريعة قبل ما تبدأ" />
          <div className="fq-list space-y-3">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} className="fq-item overflow-hidden rounded-2xl border border-ink/10 bg-white">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right font-bold text-ink transition hover:text-brown"
                  >
                    <span>{f.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-brown transition-transform duration-300 ${isOpen ? "rotate-45 bg-brown text-white" : ""}`}>
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-8 text-muted">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
