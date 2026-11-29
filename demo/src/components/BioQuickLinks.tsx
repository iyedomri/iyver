import { ArrowUpRight } from 'lucide-react'
import type { InquiryIntent } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface BioQuickLinksProps {
  t: TranslationContent['quickLinks']
  onSelectIntent: (intent: InquiryIntent) => void
}

export function BioQuickLinks({ t, onSelectIntent }: BioQuickLinksProps) {
  return (
    <section className="border-b border-white/10 bg-[#0A0A0F]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#9B9CA6] uppercase">
            {t.heading}
          </span>
          <div className="gold-rule hidden h-px flex-1 ms-6 sm:block" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item) => {
            const isExternal = Boolean(item.externalUrl)
            return (
              <a
                key={item.id}
                href={isExternal ? item.externalUrl : item.targetSection}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                onClick={() => {
                  if (item.intent) onSelectIntent(item.intent)
                }}
                className="group flex flex-col justify-between border border-white/10 bg-[#101017] p-4 transition-all hover:-translate-y-0.5 hover:border-[#D4AF37]/60 hover:bg-[#14141D]"
              >
                <div>
                  <span className="font-mono-tech text-[10px] font-bold tracking-widest text-[#D4AF37]">
                    {item.eyebrow}
                  </span>
                  <h2 className="mt-1.5 text-base font-bold text-[#F4F2ED] group-hover:text-[#D4AF37]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9B9CA6]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-xs font-semibold text-[#E2DFD6]">
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
