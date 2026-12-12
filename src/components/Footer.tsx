import Link from "next/link";
import Image from "next/image";
import { company, nav, projects, services } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pt-20 text-white/70">
      <div className="mx-auto grid w-[min(1320px,92%)] gap-12 pb-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/#home" className="mb-5 flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-xl bg-white">
              <Image src="/brand/logo.jpg" alt={company.name} fill sizes="48px" className="object-cover" />
            </span>
            <div>
              <span className="en block text-lg font-bold text-white">EMS</span>
              <span className="text-[11px] text-sand">{company.fullNameAr}</span>
            </div>
          </Link>
          <p className="text-sm leading-7">{company.description}</p>
          <p className="en mt-4 text-[10px] text-wood">{company.slogan}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: "Facebook", href: company.socials.facebook },
              { label: "Instagram", href: company.socials.instagram },
              { label: "TikTok", href: company.socials.tiktok },
            ]
              .filter((s) => s.href && s.href !== "#")
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="en rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-white/80 transition hover:border-sand hover:text-sand"
                >
                  {s.label}
                </a>
              ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-base font-extrabold text-white">روابط سريعة</h4>
          <ul className="space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-sand">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-base font-extrabold text-white">خدماتنا</h4>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href="/#services" className="transition hover:text-sand">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-base font-extrabold text-white">أحدث المشروعات</h4>
          <ul className="space-y-2.5 text-sm">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="transition hover:text-sand">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © 2026 {company.fullNameEn}. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
