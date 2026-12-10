"use client";

import { useRef, type FormEvent } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { IMG, company, services } from "@/data/site";
import SectionHeading from "../SectionHeading";
import Magnetic from "../Magnetic";

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".ct-reveal", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root },
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const msg = [
      "طلب جديد من موقع EMS 🏠",
      `الاسم: ${d.name}`,
      `الموبايل: ${d.phone}`,
      `الخدمة: ${d.service}`,
      `المساحة / المنطقة: ${d.area || "-"}`,
      `التفاصيل: ${d.notes || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section ref={root} id="contact" className="relative bg-ink py-28 text-white md:py-40">
      {/* CTA Banner */}
      <div className="mx-auto mb-24 w-[min(1320px,92%)]">
        <div className="ct-reveal relative overflow-hidden rounded-[2.5rem] border border-white/10 p-10 md:p-16">
          <Image src={IMG.livingBeige} alt="" fill sizes="92vw" className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-l from-brown-dark/95 via-brown/85 to-ink/80" />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="en mb-3 text-xs text-sand">Ready to start?</p>
              <h3 className="text-3xl font-extrabold leading-tight md:text-5xl">جاهز تحوّل مساحتك لواقع؟</h3>
              <p className="mt-4 text-white/80">احجز معاينة مجانية ومقايسة مبدئية لمشروعك مع أحد مهندسينا.</p>
            </div>
            <Magnetic>
              <a
                href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("مرحباً EMS، أريد حجز معاينة مجانية")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-ink transition hover:bg-sand"
              >
                تواصل واتساب فوراً ←
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Contact Grid */}
      <div className="mx-auto grid w-[min(1320px,92%)] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            light
            eyebrow="تواصل معنا"
            title="استشارة هندسية مجانية"
            desc="ابعتلنا تفاصيل وحدتك أو مشروعك وهيتواصل معاك فريق EMS في أقرب وقت."
          />

          <div className="ct-reveal space-y-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-sand">أرقام التواصل</p>
              <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1 font-bold" dir="ltr">
                {company.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s+/g, "")}`} className="transition hover:text-sand">
                    {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-sand">البريد الإلكتروني</p>
              <a href={`mailto:${company.email}`} className="mt-1 block font-bold transition hover:text-sand">
                {company.email}
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-sand">العنوان ومواعيد العمل</p>
              <p className="mt-1 font-bold">{company.address}</p>
              <p className="mt-1 text-sm text-white/60">{company.hours}</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="ct-reveal grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:grid-cols-2 md:p-10 lg:col-span-7"
        >
          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-bold text-sand">الاسم بالكامل *</label>
            <input
              name="name"
              required
              placeholder="مثال: أحمد محمود"
              className="w-full rounded-xl border border-white/15 bg-ink/70 px-4 py-3.5 text-white placeholder:text-white/35 focus:border-wood focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-sand">رقم الموبايل *</label>
            <input
              name="phone"
              type="tel"
              required
              placeholder="01xxxxxxxxx"
              className="w-full rounded-xl border border-white/15 bg-ink/70 px-4 py-3.5 text-white placeholder:text-white/35 focus:border-wood focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-sand">نوع الخدمة *</label>
            <select
              name="service"
              required
              defaultValue=""
              className="w-full rounded-xl border border-white/15 bg-ink/70 px-4 py-3.5 text-white focus:border-wood focus:outline-none"
            >
              <option value="" disabled>
                اختر الخدمة
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-bold text-sand">المساحة التقريبية والمنطقة</label>
            <input
              name="area"
              placeholder="مثال: 180 م² — التجمع الخامس"
              className="w-full rounded-xl border border-white/15 bg-ink/70 px-4 py-3.5 text-white placeholder:text-white/35 focus:border-wood focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-bold text-sand">تفاصيل المشروع</label>
            <textarea
              name="notes"
              rows={4}
              placeholder="احكيلنا أكتر عن المشروع أو الباقة اللي بتفكر فيها..."
              className="w-full resize-none rounded-xl border border-white/15 bg-ink/70 px-4 py-3.5 text-white placeholder:text-white/35 focus:border-wood focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="sm:col-span-2 mt-2 rounded-full bg-brown py-4 font-bold text-white transition hover:bg-wood"
          >
            إرسال الطلب عبر واتساب ←
          </button>
        </form>
      </div>
    </section>
  );
}
