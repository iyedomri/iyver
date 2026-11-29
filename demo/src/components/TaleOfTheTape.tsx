import { Ruler, Shield } from 'lucide-react'
import type { Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface TaleOfTheTapeProps {
  lang: Language
  t: TranslationContent['tape']
}

const NOTE_BY_LANG: Record<Language, string> = {
  en: '63 kg current fight weight · 183 cm frame · Switch-hitting Southpaw ready for Lightweight & Welterweight competition.',
  fr: 'Poids actuel 63 kg · 183 cm · Fausse patte switch-hitter prêt pour les catégories Légers et Welters.',
  ar: 'الوزن الحالي 63 كغ · الطول 183 سم · أعسر بقدرة تبديل الوضعية جاهز لنزالات الوزن الخفيف والوسط.',
}

export function TaleOfTheTape({ lang, t }: TaleOfTheTapeProps) {
  return (
    <section id="tape" className="border-b border-white/10 bg-[#070709] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
              {t.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9B9CA6]">{t.subtitle}</p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-white/12 bg-[#0E0E14]">
              <img
                src="/images/iyed-ring-ropes.jpg"
                alt="Iyed Omri leaning against blue boxing ring ropes between rounds"
                className="h-full w-full object-cover object-[50%_20%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 border border-white/15 bg-[#070709]/85 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
                  <Ruler className="h-4 w-4" />
                  <span>{t.edgeCalloutTitle}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D0CFC8]">
                  {t.edgeCalloutBody}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {t.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-between bg-[#0C0C11] px-4 py-3.5 transition-colors hover:bg-[#111118]"
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8E8F99] uppercase">
                    {spec.label}
                  </span>
                  <span
                    className={`mt-1 text-sm font-bold sm:text-base ${
                      spec.highlight ? 'text-[#D4AF37]' : 'text-[#F4F2ED]'
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 border border-white/10 bg-[#0E0E14] px-4 py-3 text-xs text-[#A9AAB4]">
              <Shield className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span>{NOTE_BY_LANG[lang]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
