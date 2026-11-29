import { ArrowUpRight, Code2, Globe2 } from 'lucide-react'
import { FIGHTER_PROFILE, type Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface BeyondTheRingProps {
  lang: Language
  t: TranslationContent['beyond']
}

export function BeyondTheRing({ lang, t }: BeyondTheRingProps) {
  return (
    <section id="beyond" className="border-b border-white/10 bg-[#0A0A0F] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
            {t.eyebrow}
          </span>
          <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
            {t.title}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* CS & GitHub Card */}
          <div className="flex flex-col justify-between border border-white/12 bg-[#0E0E15] p-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#D4AF37]">
                <Code2 className="h-5 w-5" />
                <span className="font-mono-tech text-xs font-bold tracking-widest uppercase">
                  GITHUB · {FIGHTER_PROFILE.socials.github.handle}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#F4F2ED]">
                {t.csTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A8A9B3]">
                {t.csBody}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="font-mono-tech text-xs text-[#9B9CA6]">
                {FIGHTER_PROFILE.education[lang]}
              </span>
              <a
                href={FIGHTER_PROFILE.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#D4AF37]/40 bg-[#15140E] px-3.5 py-2 text-xs font-bold tracking-wider text-[#D4AF37] uppercase transition-colors hover:bg-[#D4AF37] hover:text-[#070709]"
              >
                <span>{t.csCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 4-Language Card */}
          <div className="flex flex-col justify-between border border-white/12 bg-[#0E0E15] p-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#D4AF37]">
                <Globe2 className="h-5 w-5" />
                <span className="font-mono-tech text-xs font-bold tracking-widest uppercase">
                  AR · FR · EN · DE
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#F4F2ED]">
                {t.langTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A8A9B3]">
                {t.langBody}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-4">
              {FIGHTER_PROFILE.languages.map((item) => (
                <div
                  key={item.code}
                  className="border border-white/10 bg-[#0A0A0F] px-3 py-2.5"
                >
                  <div className="font-mono-tech text-xs font-bold text-[#D4AF37]">
                    {item.code}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[#F4F2ED]">
                    {item.name[lang]}
                  </div>
                  <div className="text-[10px] text-[#8E8F99]">
                    {item.level[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
