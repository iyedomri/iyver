import { AlertCircle, ArrowUpRight, Check } from 'lucide-react'
import type { InquiryIntent } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface CoachingSectionProps {
  t: TranslationContent['support']
  onChooseService: (intent: InquiryIntent, topic: string) => void
}

export function CoachingSection({ t, onChooseService }: CoachingSectionProps) {
  return (
    <section id="support" className="border-b border-white/10 bg-[#070709] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#9B9CA6]">{t.subtitle}</p>
          </div>

          <span className="font-mono-tech self-start border border-[#D4AF37]/40 bg-[#14130E] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#D4AF37] md:self-auto">
            {t.transparencyBadge}
          </span>
        </div>

        <div className="mb-8 flex items-start gap-3 border border-white/12 bg-[#0E0E15] px-4 py-3 text-xs text-[#D6D5CE]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
          <span>{t.transparencyNote}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {t.services.map((svc) => (
            <div
              key={svc.id}
              className="flex flex-col justify-between border border-white/12 bg-[#0D0D13] p-6 transition-colors hover:border-[#D4AF37]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-bold text-[#D4AF37]">
                    {svc.number}
                  </span>
                  <span className="font-mono-tech border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] tracking-wider text-[#A9AAB4] uppercase">
                    {svc.scope}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-[#F4F2ED]">
                  {svc.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A8A9B3] sm:text-sm">
                  {svc.desc}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {svc.includes.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-xs text-[#E2DFD6]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => onChooseService(svc.intent, svc.title)}
                className="mt-6 inline-flex items-center justify-between border border-white/15 bg-[#12121A] px-4 py-3 text-xs font-bold tracking-wider text-[#F4F2ED] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                <span>{svc.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
