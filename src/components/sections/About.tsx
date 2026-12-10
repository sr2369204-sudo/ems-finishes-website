"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { IMG, company, stats } from "@/data/site";
import SectionHeading from "../SectionHeading";

const STORY =
  "في EMS بنؤمن إن كل مساحة ليها قصة تستاهل تتحكي. فريقنا من المهندسين والمصممين والفنيين المحترفين بيشتغل معاك من أول فكرة لحد ما تستلم مفتاحك، بخامات مختارة بعناية وتنفيذ دقيق في كل تفصيلة، عشان بيتك يبقى المكان اللي بتحب ترجعله كل يوم.";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // image clip reveals + parallax
      gsap.utils.toArray<HTMLElement>(".ab-img").forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0 0 0)" },
          { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "power4.inOut", delay: i * 0.2, scrollTrigger: { trigger: el, start: "top 85%" } },
        );
        gsap.fromTo(
          el.querySelector("img"),
          { scale: 1.3, yPercent: -10 },
          { scale: 1.05, yPercent: 10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      gsap.to(".ab-img-small", { yPercent: -35, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".ab-badge", { rotate: 360, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });

      // scroll-highlight story text
      gsap.fromTo(
        ".ab-story .w",
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".ab-story", start: "top 80%", end: "bottom 45%", scrub: true } },
      );

      // counters
      gsap.utils.toArray<HTMLElement>(".ab-count").forEach((el) => {
        const end = Number(el.dataset.to);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(o.v).toString()),
        });
      });
      gsap.from(".ab-stat", { y: 50, opacity: 0, stagger: 0.12, scrollTrigger: { trigger: ".ab-stats", start: "top 85%" } });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid w-[min(1320px,92%)] items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative h-[560px] md:h-[680px]">
          <div className="ab-img absolute right-0 top-0 h-[85%] w-[78%] overflow-hidden rounded-[2rem]">
            <Image src={IMG.livingOpen} alt="تصميم داخلي" fill sizes="(max-width:1024px) 80vw, 40vw" className="object-cover" />
          </div>
          <div className="ab-img-small absolute bottom-0 left-0 h-[45%] w-[52%]">
            <div className="ab-img relative h-full w-full overflow-hidden rounded-[2rem] border-8 border-cream">
              <Image src={IMG.kitchenIsland} alt="مطبخ" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          {/* rotating badge */}
          <div className="ab-badge absolute left-[38%] top-[8%] grid h-32 w-32 place-items-center rounded-full bg-brown text-white shadow-2xl">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <defs>
                <path id="circ" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="en fill-sand text-[8.5px]" letterSpacing="2.5">
                <textPath href="#circ">FINISHING TODAY • LIVING TOMORROW •</textPath>
              </text>
            </svg>
            <span className="en text-xl font-bold">EMS</span>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="من نحن" title={"شريكك في بناء\nبيت أحلامك"} />
          <p className="ab-story text-xl font-semibold leading-[2.1] text-ink md:text-2xl md:leading-[2.1]">
            {STORY.split(" ").map((w, i) => (
              <span key={i} className="w">
                {w}{" "}
              </span>
            ))}
          </p>
          <p className="mt-6 leading-8 text-muted">{company.sloganAr}</p>

          <div className="ab-stats mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10">
            {stats.map((s) => (
              <div key={s.label} className="ab-stat bg-cream p-6">
                <div className="en flex items-baseline text-5xl font-bold tracking-normal text-brown">
                  <span className="ab-count" data-to={s.value}>
                    0
                  </span>
                  <span className="text-3xl">{s.suffix}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
