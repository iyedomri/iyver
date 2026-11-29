import { ArrowUpRight, Code2, FileText, Instagram, MessageCircle } from 'lucide-react'
import { FIGHTER_PROFILE, type InquiryIntent, type Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface HeroProps {
  lang: Language
  t: TranslationContent['hero']
  onSelectIntent: (intent: InquiryIntent) => void
  onOpenMediaKit: () => void
}

export function Hero({ lang, t, onSelectIntent, onOpenMediaKit }: HeroProps) {
  const isRtl = lang === 'ar'

  const stats = [
    { value: FIGHTER_PROFILE.record, label: t.statLabels.record, accent: true },
    { value: FIGHTER_PROFILE.currentWeight, label: t.statLabels.weight, accent: false },
    { value: `${FIGHTER_PROFILE.height} / ${FIGHTER_PROFILE.reach}`, label: t.statLabels.frame, accent: false },
    { value: isRtl ? 'أعسر · Switch' : 'SOUTHPAW', label: t.statLabels.stance, accent: false },
  ]

  return (
    <section id="top" className="arena-grid-bg relative overflow-hidden border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 md:pt-14 md:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Fighter Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2.5 border border-[#D4AF37]/35 bg-[#12110E] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C82333]" />
              <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[#E6C766]">
                {t.statusBadge}
              </span>
            </div>

            <div className="mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="font-display text-6xl leading-[0.9] tracking-tight text-[#F4F2ED] sm:text-7xl md:text-8xl">
                {isRtl ? 'إياد عمري' : 'IYED OMRI'}
              </h1>
              <span className="font-mono-tech border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs tracking-widest text-[#9B9CA6]">
                {t.akaLabel}
              </span>
            </div>

            <p className="mt-3 max-w-2xl text-sm font-medium text-[#C8C7C2] sm:text-base">
              {t.subtitle}
            </p>

            <blockquote className="mt-6 border-s-2 border-[#D4AF37] bg-white/[0.025] px-4 py-3 text-sm leading-relaxed text-[#E5E3DC] italic sm:text-base">
              {t.quote}
            </blockquote>

            {/* Key Stat Strip */}
            <div className="mt-7 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="bg-[#0B0B10] px-3.5 py-3.5">
                  <div
                    className={`font-mono-tech text-lg font-bold sm:text-xl ${
                      item.accent ? 'text-[#D4AF37]' : 'text-[#F4F2ED]'
                    }`}
                  >
                    {item.value}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold tracking-widest text-[#8E8F99] uppercase">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bio CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={() => onSelectIntent('sponsor')}
                className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#070709] uppercase transition-colors hover:bg-[#e5c459]"
              >
                {t.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#coaching"
                onClick={() => onSelectIntent('coaching')}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#111118] px-5 py-3 text-xs font-bold tracking-wider text-[#F4F2ED] uppercase transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
              >
                {t.secondaryCta}
              </a>

              <button
                type="button"
                onClick={onOpenMediaKit}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/10 bg-transparent px-4 py-3 text-xs font-semibold tracking-wider text-[#B6B7C0] uppercase transition-colors hover:border-white/30 hover:text-[#F4F2ED]"
              >
                <FileText className="h-4 w-4 text-[#D4AF37]" />
                {t.pressKitCta}
              </button>
            </div>

            {/* Direct Social Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
              <a
                href={FIGHTER_PROFILE.socials.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0E0E14] px-3 py-1.5 text-xs text-[#D6D5CE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>IG {FIGHTER_PROFILE.socials.instagram.handle}</span>
              </a>

              <a
                href={FIGHTER_PROFILE.socials.tiktok.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0E0E14] px-3 py-1.5 text-xs text-[#D6D5CE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <span className="font-mono-tech text-[11px] font-bold text-[#D4AF37]">TT</span>
                <span>TikTok {FIGHTER_PROFILE.socials.tiktok.handle}</span>
              </a>

              <a
                href={`https://wa.me/${FIGHTER_PROFILE.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0E0E14] px-3 py-1.5 text-xs text-[#D6D5CE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={FIGHTER_PROFILE.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0E0E14] px-3 py-1.5 text-xs text-[#D6D5CE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <Code2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>GitHub {FIGHTER_PROFILE.socials.github.handle}</span>
              </a>
            </div>
          </div>

          {/* Hero Portrait Frame */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-2 -z-10 border border-[#D4AF37]/20" />
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#0C0C10]">
                <img
                  src="/images/iyed-bw-guard.jpg"
                  alt="Iyed Omri in Everlast boxing guard inside the ring"
                  className="h-full w-full object-cover object-[50%_18%] contrast-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/35" />

                <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
                  <span className="font-mono-tech border border-white/15 bg-[#070709]/80 px-2.5 py-1 text-[10px] tracking-widest text-[#F4F2ED] backdrop-blur-sm">
                    {t.photoBadgeTop}
                  </span>
                  <span className="font-mono-tech border border-[#D4AF37]/50 bg-[#070709]/85 px-2.5 py-1 text-[10px] font-bold tracking-widest text-[#D4AF37] backdrop-blur-sm">
                    8–0
                  </span>
                </div>

                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between border-t border-white/15 pt-3">
                  <div>
                    <div className="font-display text-2xl tracking-wide text-[#F4F2ED]">
                      {isRtl ? 'إياد عمري' : 'IYED OMRI'}
                    </div>
                    <div className="font-mono-tech text-[11px] tracking-widest text-[#D4AF37]">
                      {t.photoBadgeBottom}
                    </div>
                  </div>
                  <div className="font-mono-tech text-[10px] tracking-widest text-[#9B9CA6]">
                    EVERLAST · MONASTIR
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
