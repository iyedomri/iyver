import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import type { InquiryIntent } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface SponsorSectionProps {
  t: TranslationContent['sponsors']
  onChoosePackage: (intent: InquiryIntent, topic: string) => void
}

export function SponsorSection({ t, onChoosePackage }: SponsorSectionProps) {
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
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                {t.earlyAdvantageBadge}
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-[#F4F2ED]">
              {t.earlyAdvantageTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#C8C7C2]">
              {t.earlyAdvantageBody}
            </p>
          </div>
        </div>

        {/* Aligned Categories */}
        <div className="mb-10">
          <h3 className="font-mono-tech mb-4 text-xs font-bold tracking-[0.2em] text-[#9B9CA6] uppercase">
            {t.categoriesTitle}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.categories.map((cat) => (
              <div
                key={cat.title}
                className="border border-white/10 bg-[#0E0E14] p-4 transition-colors hover:border-white/25"
              >
                <h4 className="text-sm font-bold text-[#F4F2ED]">{cat.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9B9CA6]">
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Tiers */}
        <div>
          <h3 className="font-mono-tech mb-4 text-xs font-bold tracking-[0.2em] text-[#9B9CA6] uppercase">
            {t.packagesTitle}
          </h3>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.packages.map((pkg, idx) => {
              const featured = idx === 2
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between border p-6 ${
                    featured
                      ? 'border-[#D4AF37]/70 bg-[#13120D]'
                      : 'border-white/12 bg-[#0E0E14]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                        {pkg.tier}
                      </span>
                      {featured && (
                        <span className="font-mono-tech border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-bold text-[#D4AF37]">
                          FLAGSHIP
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 text-xl font-bold text-[#F4F2ED]">
                      {pkg.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#9B9CA6]">{pkg.tagline}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D7D0]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => onChoosePackage('sponsor', pkg.name)}
                    className={`mt-6 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold tracking-wider uppercase transition-colors ${
                      featured
                        ? 'bg-[#D4AF37] text-[#070709] hover:bg-[#e5c459]'
                        : 'border border-white/20 bg-[#14141C] text-[#F4F2ED] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                    }`}
                  >
                    <span>{pkg.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
