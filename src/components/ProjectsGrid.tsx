"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, Flip, useGSAP } from "@/lib/gsap";
import { categories, projects, type ProjectCategory } from "@/data/site";

export default function ProjectsGrid() {
  const root = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const flipState = useRef<Flip.FlipState | null>(null);

  const list = active === "all" ? projects : projects.filter((p) => p.category === active);

  const changeFilter = (cat: ProjectCategory | "all") => {
    if (cat === active) return;
    if (gridRef.current) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll(".pg-card"));
    }
    setActive(cat);
  };

  useGSAP(
    () => {
      if (flipState.current) {
        Flip.from(flipState.current, {
          duration: 0.65,
          ease: "power3.inOut",
          stagger: 0.03,
          scale: true,
          simple: true,
          clearProps: "transform,opacity",
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 24, scale: 0.96 },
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
        ".pg-head",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" },
      );
      gsap.fromTo(
        ".pg-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.75, delay: 0.15, ease: "power3.out", clearProps: "transform,opacity" },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div className="mx-auto w-[min(1320px,92%)]">
          <p className="pg-head en mb-4 flex items-center gap-3 text-xs text-sand">
            <span className="h-px w-10 bg-sand" /> EMS Portfolio
          </p>
          <h1 className="pg-head text-4xl font-extrabold leading-tight md:text-7xl">مشروعاتنا</h1>
          <p className="pg-head mt-5 max-w-2xl text-lg leading-8 text-white/70">
            أعمالنا تتحدث عنا — استعرض أحدث مشاريع التشطيبات والديكورات السكنية والإدارية والتجارية التي نفذها فريق EMS.
          </p>

          {/* Filter Tabs */}
          <div className="pg-head mt-10 flex flex-wrap gap-3">
            {categories.map((c) => {
              const count = c.key === "all" ? projects.length : projects.filter((p) => p.category === c.key).length;
              const isOn = active === c.key;
              return (
                <button
                  key={c.key}
                  onClick={() => changeFilter(c.key)}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-colors duration-300 ${
                    isOn
                      ? "bg-brown text-white shadow-lg shadow-brown/30"
                      : "border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                  }`}
                >
                  <span>{c.label}</span>
                  <span className={`en text-[11px] ${isOn ? "text-sand" : "text-white/40"}`}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-cream py-20 md:py-28">
        <div ref={gridRef} className="mx-auto grid w-[min(1320px,92%)] gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.length === 0 ? (
            <div className="col-span-full rounded-[2rem] border border-dashed border-brown/35 bg-white px-6 py-16 text-center shadow-sm">
              <span className="inline-block rounded-full bg-brown px-5 py-1.5 text-xs font-bold text-white">قريباً</span>
              <h2 className="mt-4 text-2xl font-extrabold text-ink">جاري رفع مشروعات هذا القسم</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                نعمل حالياً على تجهيز وتوثيق صور مشروعات EMS الحقيقية في هذا التصنيف.
              </p>
            </div>
          ) : (
            list.map((p) => (
            <div key={p.slug} className="pg-card">
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="تفاصيل"
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 92vw, (max-width:1200px) 46vw, 31vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-ink/75 px-3.5 py-1 text-xs font-bold text-sand backdrop-blur-md">
                    {categories.find((c) => c.key === p.category)?.label}
                  </span>
                  <span className="en absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-ink">
                    {p.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold text-brown">
                    {p.location} · {p.area}
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold text-ink transition-colors group-hover:text-brown">{p.title}</h2>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted">{p.summary}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5 text-sm font-bold text-ink">
                    <span>تفاصيل المشروع</span>
                    <span className="text-brown transition-transform duration-300 group-hover:-translate-x-2">←</span>
                  </div>
                </div>
              </Link>
            </div>
          )))}
        </div>
      </section>
    </div>
  );
}
