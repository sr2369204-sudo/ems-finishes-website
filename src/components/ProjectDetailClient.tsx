"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { categories, company, type Project } from "@/data/site";

export default function ProjectDetailClient({ project, related }: { project: Project; related: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.from(".pd-in", { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out" });
      gsap.from(".pd-gal", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        scrollTrigger: { trigger: ".pd-gallery", start: "top 85%" },
      });
    },
    { scope: root },
  );

  const catLabel = categories.find((c) => c.key === project.category)?.label;

  return (
    <div ref={root}>
      {/* Hero */}
      <section className="relative min-h-[70vh] overflow-hidden bg-ink pb-16 pt-36 text-white flex items-end">
        <Image src={project.cover} alt={project.title} fill preload sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />

        <div className="relative z-10 mx-auto w-[min(1320px,92%)]">
          <Link href="/projects" className="pd-in mb-6 inline-flex items-center gap-2 text-sm font-bold text-sand transition hover:text-white">
            → العودة لكل المشروعات
          </Link>
          <div className="pd-in mb-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-brown px-4 py-1.5 text-xs font-bold text-white">{catLabel}</span>
            <span className="en rounded-full border border-white/25 px-4 py-1.5 text-[11px]">{project.style}</span>
          </div>
          <h1 className="pd-in text-4xl font-extrabold leading-tight md:text-6xl">{project.title}</h1>
          <p className="pd-in mt-4 max-w-2xl text-lg text-white/80">{project.summary}</p>
        </div>
      </section>

      {/* Specs + Description */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid w-[min(1320px,92%)] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-extrabold text-ink md:text-3xl">عن المشروع</h2>
            <p className="mt-4 text-lg leading-9 text-charcoal">{project.description}</p>

            <h3 className="mt-10 text-xl font-extrabold text-ink">نطاق الأعمال المنفذة</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.scope.map((s) => (
                <span key={s} className="rounded-full border border-brown/25 bg-white px-5 py-2 text-sm font-bold text-brown">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-ink/10 bg-white p-8 shadow-sm lg:col-span-4 lg:self-start">
            <h3 className="mb-6 text-lg font-extrabold text-ink">بيانات المشروع</h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-ink/10 pb-3">
                <dt className="text-muted">الموقع</dt>
                <dd className="font-bold text-ink">{project.location}</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-3">
                <dt className="text-muted">المساحة</dt>
                <dd className="font-bold text-ink">{project.area}</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-3">
                <dt className="text-muted">مدة التنفيذ</dt>
                <dd className="font-bold text-ink">{project.duration}</dd>
              </div>
              <div className="flex justify-between border-b border-ink/10 pb-3">
                <dt className="text-muted">سنة التسليم</dt>
                <dd className="en font-bold text-ink">{project.year}</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-muted">الستايل</dt>
                <dd className="en font-bold text-brown">{project.style}</dd>
              </div>
            </dl>

            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`مرحباً EMS، أعجبني مشروع "${project.title}" وأريد الاستفسار عن مشروع مشابه`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 block rounded-full bg-brown py-4 text-center text-sm font-bold text-white transition hover:bg-wood"
            >
              اطلب مشروعاً مشابهاً عبر واتساب
            </a>
          </aside>
        </div>

        {/* Gallery */}
        <div className="pd-gallery mx-auto mt-20 w-[min(1320px,92%)]">
          <h3 className="mb-8 text-2xl font-extrabold text-ink md:text-3xl">صور المشروع</h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((src, i) => (
              <button
                key={`${src}-${i}`}
                onClick={() => setLightbox(src)}
                data-cursor="تكبير"
                className={`pd-gal group relative overflow-hidden rounded-3xl ${i === 0 ? "md:col-span-2 h-[380px]" : "h-[300px]"}`}
              >
                <Image
                  src={src}
                  alt={`${project.title} - ${i + 1}`}
                  fill
                  sizes="(max-width:768px) 92vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mx-auto mt-24 w-[min(1320px,92%)]">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-ink">مشروعات مشابهة</h3>
              <Link href="/projects" className="text-sm font-bold text-brown hover:underline">
                عرض الكل ←
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group overflow-hidden rounded-3xl border border-ink/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image src={r.cover} alt={r.title} fill sizes="(max-width:768px) 92vw, 30vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-brown">{r.location}</p>
                    <h4 className="mt-1 font-extrabold text-ink">{r.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-md"
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="إغلاق"
            className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/25 text-xl text-white hover:bg-white hover:text-ink"
          >
            ✕
          </button>
          <div className="relative h-[82vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={lightbox} alt={project.title} fill sizes="95vw" className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
