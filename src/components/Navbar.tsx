"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { IMG, company, nav } from "@/data/site";
import Magnetic from "./Magnetic";

const NAV_META: Record<string, { en: string; desc: string }> = {
  "/#home": { en: "Home", desc: "البداية" },
  "/#about": { en: "About Us", desc: "قصتنا وخبرتنا" },
  "/#services": { en: "Services", desc: "9 خدمات متكاملة" },
  "/#packages": { en: "Packages", desc: "اقتصادية · سوبر · ألترا" },
  "/#calculator": { en: "Calculator", desc: "احسب تكلفة شقتك" },
  "/projects": { en: "Portfolio", desc: "16 مشروع منفّذ" },
  "/#contact": { en: "Contact", desc: "احجز معاينتك" },
};

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    let isSolid = false;
    let isHidden = false;
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        const nextSolid = y > 60;
        if (nextSolid !== isSolid) {
          isSolid = nextSolid;
          headerRef.current?.classList.toggle("nav-solid", isSolid);
        }
        const nextHidden = y >= 180 && self.direction === 1;
        if (nextHidden !== isHidden) {
          isHidden = nextHidden;
          gsap.to(headerRef.current, { yPercent: isHidden ? -110 : 0, duration: 0.35, overwrite: "auto" });
        }
      },
    });
  });

  useGSAP(
    () => {
      if (!open || !menuRef.current) return;
      gsap.fromTo(
        menuRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power4.inOut", clearProps: "clipPath" },
      );
      gsap.fromTo(
        ".m-link",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.045, duration: 0.45, delay: 0.14, ease: "power3.out", clearProps: "transform,opacity" },
      );
      gsap.fromTo(
        ".m-feat",
        { scale: 0.92, y: 20, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, stagger: 0.08, duration: 0.45, delay: 0.28, ease: "power3.out", clearProps: "transform,opacity" },
      );
      gsap.fromTo(
        ".m-foot",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, delay: 0.32, ease: "power2.out", clearProps: "transform,opacity" },
      );
    },
    { scope: menuRef, dependencies: [open] },
  );

  const toggle = (v = !open) => {
    setOpen(v);
    const w = window as Window & { __emsLenis?: { stop(): void; start(): void } };
    if (v) {
      gsap.set(headerRef.current, { yPercent: 0 });
      w.__emsLenis?.stop();
    } else {
      w.__emsLenis?.start();
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 py-4 transition-[background,padding,box-shadow] duration-500 [&.nav-solid]:bg-ink/90 [&.nav-solid]:py-2.5 [&.nav-solid]:shadow-2xl [&.nav-solid]:backdrop-blur-xl"
      >
        <div className="mx-auto flex w-[min(1320px,92%)] items-center justify-between">
          <Link href="/#home" className="flex items-center gap-3" onClick={() => toggle(false)}>
            <span className="relative h-11 w-11 overflow-hidden rounded-xl bg-white sm:h-12 sm:w-12">
              <Image src="/brand/logo.jpg" alt={company.name} fill sizes="48px" className="object-cover" />
            </span>
            <span className="en text-lg font-bold text-white sm:text-xl">EMS</span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="group/l relative text-sm font-semibold text-white/85 transition hover:text-white">
                {n.label}
                <span className="absolute -bottom-1.5 right-0 h-px w-0 bg-sand transition-all duration-500 group-hover/l:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full bg-brown px-6 py-3 text-sm font-bold text-white transition hover:bg-wood sm:inline-block"
              >
                احجز معاينة مجانية
              </a>
            </Magnetic>
            <button
              onClick={() => toggle()}
              aria-label="القائمة"
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-sand/35 bg-ink/70 backdrop-blur-md lg:hidden"
            >
              <span className="h-0.5 w-5 rounded bg-sand" />
              <span className="h-0.5 w-3.5 self-end rounded bg-white mr-2.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Architectural Mobile Menu */}
      {open && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto bg-[#14100d] text-white lg:hidden"
        >
          {/* Ambient interior backdrop + warm bronze gradient */}
          <div className="pointer-events-none fixed inset-0">
            <Image src={IMG.livingBeige} alt="" fill sizes="100vw" className="object-cover opacity-[0.14]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#14100d]/95 via-[#1b140f]/92 to-[#2a1c12]/95" />
            <div className="en text-outline pointer-events-none absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[24vw] font-extrabold opacity-25">
              EMS
            </div>
          </div>

          <div className="relative z-10 flex min-h-full flex-col justify-between px-5 pb-6 pt-5">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <Link href="/#home" onClick={() => toggle(false)} className="flex items-center gap-3">
                <span className="relative h-11 w-11 overflow-hidden rounded-2xl bg-white ring-2 ring-sand/30">
                  <Image src="/brand/logo.jpg" alt={company.name} fill sizes="44px" className="object-cover" />
                </span>
                <div>
                  <span className="en block text-base font-extrabold tracking-widest text-white">EMS</span>
                  <span className="text-[11px] text-sand/90">تشطيبات وديكورات</span>
                </div>
              </Link>
              <button
                onClick={() => toggle(false)}
                aria-label="إغلاق القائمة"
                className="flex items-center gap-2 rounded-full border border-sand/30 bg-white/5 px-4 py-2 text-xs font-bold text-sand backdrop-blur-md active:scale-95"
              >
                <span>إغلاق</span>
                <span className="text-sm">✕</span>
              </button>
            </div>

            {/* 2-Column Editorial Bento Navigation */}
            <div className="my-5 grid grid-cols-2 gap-2.5">
              {nav.map((n, i) => {
                const meta = NAV_META[n.href];
                const isProjects = n.href === "/projects";
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => toggle(false)}
                    className={`m-link group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-colors active:scale-[0.98] ${
                      isProjects
                        ? "col-span-2 border-sand/35 bg-gradient-to-l from-brown/45 via-brown/25 to-white/5"
                        : "border-white/10 bg-white/[0.04] hover:border-sand/30 hover:bg-white/[0.08]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="en text-[10px] font-bold text-wood">0{i + 1}</span>
                      <span className="text-xs text-sand/70 transition-transform group-hover:-translate-x-1">↖</span>
                    </div>
                    <div className="mt-4">
                      <span className="block text-lg font-extrabold text-white">{n.label}</span>
                      {meta && <span className="mt-0.5 block text-[11px] text-white/55">{meta.desc}</span>}
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Mini Visual Featured Strip */}
            <div className="mb-5">
              <p className="mb-2.5 flex items-center gap-2 text-[11px] font-bold text-sand">
                <span className="h-px w-6 bg-sand" /> مختارات من أعمالنا
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/projects/ems-luxury-apartment"
                  onClick={() => toggle(false)}
                  className="m-feat relative h-24 overflow-hidden rounded-2xl border border-white/15"
                >
                  <Image src={IMG.realReception1} alt="تشطيب شقة مودرن" fill sizes="45vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5">
                    <p className="text-xs font-extrabold text-white">شقة مودرن · EMS</p>
                    <p className="text-[10px] text-sand">ألترا لوكس · 220 م²</p>
                  </div>
                </Link>
                <Link
                  href="/projects/ems-walkin-dressing"
                  onClick={() => toggle(false)}
                  className="m-feat relative h-24 overflow-hidden rounded-2xl border border-white/15"
                >
                  <Image src={IMG.realDressing1} alt="دريسنج روم EMS" fill sizes="45vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5">
                    <p className="text-xs font-extrabold text-white">غرفة ملابس خشب</p>
                    <p className="text-[10px] text-sand">تنفيذ حقيقي · ليد داخلي</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Bottom Glass Action Dock */}
            <div className="m-foot rounded-3xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => toggle(false)}
                  className="rounded-2xl bg-brown py-3 text-center text-xs font-extrabold text-white shadow-lg shadow-brown/30"
                >
                  معاينة مجانية واتساب
                </a>
                <a
                  href={`tel:${company.phone.replace(/\s+/g, "")}`}
                  onClick={() => toggle(false)}
                  className="rounded-2xl border border-white/20 bg-white/5 py-3 text-center text-xs font-extrabold text-white"
                >
                  اتصل الآن
                </a>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[10px] text-white/55">
                <span>{company.hours}</span>
                <span className="en text-wood">Finishing Today</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
