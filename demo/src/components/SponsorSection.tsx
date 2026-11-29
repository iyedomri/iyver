import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import type { InquiryIntent } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface SponsorSectionProps {
  t: TranslationContent['sponsors']
  onChooseWay: (intent: InquiryIntent, topic: string) => void
}

export function SponsorSection({ t, onChooseWay }: SponsorSectionProps) {
  return (
    <section id="sponsors" className="border-b border-white/10 bg-[#0A0A0F] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A9B3] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="border border-[#D4AF37]/35 bg-[#12110E] p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                {t.honestBadge}
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-[#F4F2ED]">
              {t.honestTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#C8C7C2]">
              {t.honestBody}
            </p>
          </div>
        </div>

        {/* Value Pillars */}
        <div className="mb-10">
          <h3 className="font-mono-tech mb-4 text-xs font-bold tracking-[0.2em] text-[#9B9CA6] uppercase">
            {t.pillarsTitle}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-white/10 bg-[#0E0E14] p-4 transition-colors hover:border-white/25"
              >
                <h4 className="text-sm font-bold text-[#F4F2ED]">{pillar.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9B9CA6]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Collaboration Ways */}
        <div>
          <h3 className="font-mono-tech mb-4 text-xs font-bold tracking-[0.2em] text-[#9B9CA6] uppercase">
            {t.waysTitle}
          </h3>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.ways.map((way) => (
              <div
                key={way.id}
                className="flex flex-col justify-between border border-white/12 bg-[#0E0E14] p-6 transition-colors hover:border-[#D4AF37]/50"
              >
                <div>
                  <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                    {way.code}
                  </span>

                  <h4 className="mt-2 text-xl font-bold text-[#F4F2ED]">
                    {way.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#9B9CA6]">{way.tagline}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                    {way.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D7D0]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => onChooseWay('sponsor', way.name)}
                  className="mt-6 inline-flex items-center justify-center gap-2 border border-white/20 bg-[#14141C] px-4 py-3 text-xs font-bold tracking-wider text-[#F4F2ED] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070709]"
                >
                  <span>{way.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
