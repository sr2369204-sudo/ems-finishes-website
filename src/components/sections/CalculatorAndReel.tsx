"use client";

import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { IMG, company } from "@/data/site";
import SectionHeading from "../SectionHeading";

const UNIT_TYPES = [
  { id: "apartment", label: "شقة سكنية" },
  { id: "villa", label: "فيلا" },
  { id: "duplex", label: "دوبلكس" },
  { id: "commercial", label: "مكتب / عيادة / محل" },
];

const UNIT_STATES = [
  { id: "brick", label: "طوب أحمر", factor: 1.0 },
  { id: "semi", label: "نصف تشطيب (محارة)", factor: 0.86 },
  { id: "renovate", label: "تجديد شقة قديمة", factor: 1.12 },
];

const FINISH_LEVELS = [
  { id: "practical", name: "عملي اقتصادي", desc: "خامات فرز أول عملية", avg: 3500 },
  { id: "super", name: "سوبر لوكس", desc: "بورسلين + جبس + ليد", avg: 5500 },
  { id: "ultra", name: "ألترا لوكس", desc: "رخام + تجاليد + سمارت", avg: 8000 },
];

const ADDONS = [
  { id: "3d", label: "تصميم 3D كامل", cost: 18000 },
  { id: "kitchen", label: "مطبخ مودرن", cost: 75000 },
  { id: "dressing", label: "غرفة ملابس (Dressing)", cost: 55000 },
  { id: "smart", label: "سمارت هوم", cost: 45000 },
];

export default function CalculatorAndReel() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [unitType, setUnitType] = useState(UNIT_TYPES[0].label);
  const [stateId, setStateId] = useState("brick");
  const [area, setArea] = useState(150);
  const [levelId, setLevelId] = useState("super");
  const [addons, setAddons] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);

  useGSAP(
    () => {
      gsap.fromTo(
        ".calc-in",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        },
      );
    },
    { scope: root },
  );

  const toggleAddon = (id: string) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const calc = useMemo(() => {
    const st = UNIT_STATES.find((s) => s.id === stateId) ?? UNIT_STATES[0];
    const lv = FINISH_LEVELS.find((p) => p.id === levelId) ?? FINISH_LEVELS[1];
    const extras = ADDONS.filter((a) => addons.includes(a.id)).reduce((sum, a) => sum + a.cost, 0);
    const base = Math.round(area * lv.avg * st.factor + extras);
    const min = Math.round((base * 0.95) / 1000) * 1000;
    const max = Math.round((base * 1.08) / 1000) * 1000;
    const months = area <= 140 ? "2.5 – 3.5 شهور" : area <= 250 ? "3.5 – 4.5 شهور" : "5 – 7 شهور";
    return { st, lv, base, min, max, months };
  }, [area, levelId, stateId, addons]);

  const fmt = (n: number) => n.toLocaleString("en-US");

  const sendWhatsApp = () => {
    const selectedAddons = ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.label);
    const lines = [
      "طلب معاينة بنظام نسبة الإشراف (Cost-Plus) من موقع EMS 🧮🏠",
      `نوع الوحدة: ${unitType}`,
      `الحالة الحالية: ${calc.st.label}`,
      `المساحة: ${area} م²`,
      `مستوى التشطيب والخامات المستهدف: ${calc.lv.name}`,
      `الإضافات: ${selectedAddons.length ? selectedAddons.join("، ") : "بدون إضافات"}`,
      `الميزانية التقديرية بالسوق: ${fmt(calc.min)} – ${fmt(calc.max)} ج.م`,
      "أريد حجز معاينة مجانية ومعرفة تفاصيل نسبة الإشراف.",
    ];
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  };

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section ref={root} id="calculator" className="relative overflow-hidden bg-cream py-20 md:py-32">
      <div className="mx-auto w-[min(1320px,92%)]">
        <SectionHeading
          center
          eyebrow="حاسبة الميزانية وفيديو التنفيذ"
          title={"احسب ميزانية تشطيبك\nفي 30 ثانية"}
          desc="اعرف الميزانية التقديرية لخامات ومصنعيات وحدتك بأسعار السوق الحالية (التنفيذ بنظام نسبة الإشراف Cost-Plus بالفواتير الأصلية)."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Finishing Cost Calculator */}
          <div className="calc-in rounded-[2rem] border border-ink/10 bg-white p-6 shadow-xl sm:p-8 lg:col-span-7">
            {/* Unit Type */}
            <div className="mb-6">
              <label className="mb-2.5 block text-xs font-extrabold text-brown">1. نوع الوحدة</label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {UNIT_TYPES.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUnitType(u.label)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                      unitType === u.label
                        ? "border-brown bg-brown text-white"
                        : "border-ink/10 bg-cream text-charcoal hover:border-brown/40"
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Current State */}
            <div className="mb-6">
              <label className="mb-2.5 block text-xs font-extrabold text-brown">2. حالة الوحدة الحالية</label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {UNIT_STATES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStateId(s.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                      stateId === s.id
                        ? "border-ink bg-ink text-sand"
                        : "border-ink/10 bg-cream text-charcoal hover:border-ink/40"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Area Slider */}
            <div className="mb-6 rounded-2xl border border-ink/10 bg-cream/70 p-4">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="ems-area" className="text-xs font-extrabold text-brown">
                  3. مساحة الوحدة التقريبية
                </label>
                <span className="rounded-full bg-ink px-4 py-1 text-sm font-extrabold text-sand">
                  {area} م²
                </span>
              </div>
              <input
                id="ems-area"
                type="range"
                min={60}
                max={600}
                step={5}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-ink/15 accent-brown"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-muted">
                <span>60 م²</span>
                <span>200 م²</span>
                <span>400 م²</span>
                <span>600 م²</span>
              </div>
            </div>

            {/* Target Finishing Level */}
            <div className="mb-6">
              <label className="mb-2.5 block text-xs font-extrabold text-brown">4. مستوى التشطيب والخامات المستهدف</label>
              <div className="grid grid-cols-3 gap-2">
                {FINISH_LEVELS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLevelId(p.id)}
                    className={`rounded-xl border px-2 py-3 text-center transition-colors ${
                      levelId === p.id
                        ? "border-brown bg-brown text-white shadow-md shadow-brown/25"
                        : "border-ink/10 bg-cream text-charcoal hover:border-brown/40"
                    }`}
                  >
                    <span className="block text-xs font-extrabold sm:text-sm">{p.name}</span>
                    <span className={`mt-0.5 block text-[10px] ${levelId === p.id ? "text-sand" : "text-muted"}`}>
                      {p.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="mb-7">
              <label className="mb-2.5 block text-xs font-extrabold text-brown">5. إضافات اختيارية</label>
              <div className="flex flex-wrap gap-2">
                {ADDONS.map((a) => {
                  const on = addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAddon(a.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                        on
                          ? "border-ink bg-ink text-sand"
                          : "border-ink/15 bg-white text-charcoal hover:border-brown"
                      }`}
                    >
                      {on ? "✓ " : "+ "}
                      {a.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Result Box */}
            <div className="rounded-3xl bg-ink p-6 text-white">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-sand">التكلفة التقديرية المتوقعة</p>
                  <p className="en mt-1 text-2xl font-extrabold tracking-normal text-white sm:text-3xl">
                    {fmt(calc.min)} – {fmt(calc.max)} <span className="font-sans text-sm font-bold text-sand">ج.م</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-center">
                  <p className="text-[11px] text-white/60">مدة التنفيذ المتوقعة</p>
                  <p className="text-sm font-extrabold text-sand">{calc.months}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-brown py-4 text-sm font-extrabold text-white transition hover:bg-wood sm:text-base"
              >
                احصل على مقايسة تفصيلية عبر واتساب ←
              </button>
              <p className="mt-2.5 text-center text-[11px] text-white/55">
                * الميزانية تقديرية بمتوسط أسعار السوق — التنفيذ بنظام نسبة الإشراف (Cost-Plus) بفواتير أصلية 100%.
              </p>
            </div>
          </div>

          {/* 9:16 Luxury Reel Video Showcase */}
          <div className="calc-in flex flex-col items-center lg:col-span-5">
            <div className="relative w-full max-w-[330px] overflow-hidden rounded-[2.6rem] border-[7px] border-ink bg-ink shadow-[0_30px_80px_rgba(22,20,18,.35)]">
              <div className="relative aspect-[9/16] w-full bg-ink">
                <video
                  ref={videoRef}
                  src="/videos/ems-reel.mp4"
                  poster={IMG.realReception1}
                  playsInline
                  preload="none"
                  controls={playing}
                  onEnded={() => setPlaying(false)}
                  onPause={() => setPlaying(false)}
                  onPlay={() => setPlaying(true)}
                  className="h-full w-full object-cover"
                />

                {!playing && (
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label="تشغيل فيديو تنفيذ EMS"
                    className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-ink/90 via-ink/35 to-ink/50 p-6 text-center text-white"
                  >
                    <span className="mb-4 rounded-full border border-sand/50 bg-ink/80 px-4 py-1 text-xs font-bold text-sand">
                      فيديو حقيقي · 18 ثانية
                    </span>
                    <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-sand bg-brown/90 text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <svg viewBox="0 0 24 24" className="mr-1 h-9 w-9 fill-current">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <p className="mt-5 text-lg font-extrabold">شاهد جودة تنفيذ EMS</p>
                    <p className="mt-1 text-xs text-white/75">اضغط للتشغيل بالصوت</p>
                  </button>
                )}
              </div>
            </div>
            <p className="mt-4 text-center text-xs font-semibold text-muted">
              مقتطفات حقيقية من تسليمات EMS (مطبخ · دريسنج روم · تجاليد خشب)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
