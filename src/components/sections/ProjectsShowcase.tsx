"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, Flip, useGSAP } from "@/lib/gsap";
import { categories, projects, type ProjectCategory } from "@/data/site";
import SectionHeading from "../SectionHeading";
import Magnetic from "../Magnetic";

export default function ProjectsShowcase() {
  const root = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const [mobLimit, setMobLimit] = useState(3);
  const flipState = useRef<Flip.FlipState | null>(null);

  const filtered = active === "all" ? projects.slice(0, 6) : projects.filter((p) => p.category === active).slice(0, 6);

  const changeFilter = (cat: ProjectCategory | "all") => {
    if (cat === active) return;
    if (gridRef.current) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll(".pj-card"));
    }
    setActive(cat);
    setMobLimit(3);
  };

  useGSAP(
    () => {
      if (flipState.current) {
        Flip.from(flipState.current, {
          duration: 0.65,
          ease: "power3.inOut",
          stagger: 0.04,
          scale: true,
          simple: true,
          clearProps: "transform,opacity",
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 24, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.5, clearProps: "transform,opacity" },
            ),
        });
        flipState.current = null;
      }
    },
    { scope: root, dependencies: [active] },
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".pj-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".pj-grid", start: "top 86%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="projects" className="relative bg-ink py-20 text-white md:py-36">
      <div className="mx-auto w-[min(1320px,92%)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            light
            eyebrow="مشروعاتنا"
            title="أعمالنا تتحدث عنا"
            desc="نماذج من الشقق والفلل والمقرات الإدارية والتجارية التي نفّذها فريق EMS على المفتاح."
          />
          <Magnetic>
            <Link
              href="/projects"
              className="mb-10 hidden items-center gap-3 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:border-sand hover:bg-sand hover:text-ink lg:inline-flex"
            >
              كل المشروعات ({projects.length}) <span>←</span>
            </Link>
          </Magnetic>
        </div>

        {/* Category Filter — scrollable single row on mobile */}
        <div className="-mx-2 mb-8 flex gap-2.5 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => {
            const isOn = active === c.key;
            return (
              <button
                key={c.key}
                onClick={() => changeFilter(c.key)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition-colors sm:px-6 sm:text-sm ${
                  isOn
                    ? "bg-brown text-white shadow-lg shadow-brown/30"
                    : "border border-white/15 bg-white/5 text-white/75 hover:border-white/40 hover:text-white"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="pj-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-[2rem] border border-dashed border-sand/30 bg-white/5 px-6 py-16 text-center">
              <span className="inline-block rounded-full bg-brown px-5 py-1.5 text-xs font-bold text-white">قريباً</span>
              <h3 className="mt-4 text-2xl font-extrabold text-white">جاري رفع مشروعات هذا القسم</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-white/65">
                نعمل حالياً على تجهيز وتوثيق صور مشروعات EMS الحقيقية في هذا التصنيف.
              </p>
            </div>
          ) : (
            filtered.map((p, idx) => (
            <div
              key={p.slug}
              className={`pj-card ${idx >= mobLimit ? "hidden md:block" : ""} ${
                idx === 0 || idx === 3 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="التفاصيل"
                className="group relative block h-[280px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-charcoal sm:h-[340px] lg:h-[420px] lg:rounded-[2rem]"
              >
                <Image
                  src={p.cover}
                  alt={p.title}
                  fill
                  loading="eager"
                  sizes="(max-width:768px) 92vw, (max-width:1200px) 50vw, 40vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent transition duration-500 group-hover:via-ink/55" />

                <div className="absolute right-4 top-4 flex flex-wrap gap-2 sm:right-6 sm:top-6">
                  <span className="rounded-full bg-ink/85 px-3.5 py-1 text-[11px] font-bold text-sand">
                    {categories.find((c) => c.key === p.category)?.label}
                  </span>
                  <span className="en rounded-full border border-white/20 bg-ink/70 px-3 py-1 text-[10px] text-white">
                    {p.year}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8">
                  <p className="mb-1 text-[11px] text-sand/90 sm:text-xs">
                    {p.location} · {p.area}
                  </p>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-white sm:text-xl md:text-2xl">{p.title}</h3>
                      <p className="mt-1.5 line-clamp-1 max-w-lg text-xs text-white/75 sm:line-clamp-2 sm:text-sm">{p.summary}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-ink/70 text-base transition duration-500 group-hover:-rotate-45 group-hover:border-brown group-hover:bg-brown sm:h-12 sm:w-12 sm:text-lg">
                      ←
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )))}
        </div>

        {/* Mobile bottom actions: Show +1 more OR go to full portfolio */}
        <div className="mt-7 flex flex-col items-center gap-3 md:hidden">
          {mobLimit < filtered.length && (
            <button
              onClick={() => setMobLimit((n) => Math.min(n + 1, filtered.length))}
              className="w-full rounded-full border border-sand/40 bg-white/5 py-3.5 text-sm font-bold text-white transition active:scale-95"
            >
              اعرض المزيد ({mobLimit} / {filtered.length})
            </button>
          )}
          <Link
            href="/projects"
            className="w-full rounded-full bg-brown py-3.5 text-center text-sm font-bold text-white"
          >
            عرض كل المشروعات ({projects.length}) ←
          </Link>
        </div>
      </div>
    </section>
  );
}
