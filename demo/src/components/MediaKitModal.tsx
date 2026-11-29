import { useState } from 'react'
import { Check, Copy, Printer, X } from 'lucide-react'
import { FIGHTER_PROFILE, type Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface MediaKitModalProps {
  open: boolean
  onClose: () => void
  lang: Language
  t: TranslationContent['mediaKit']
}

export function MediaKitModal({ open, onClose, lang, t }: MediaKitModalProps) {
  const [copied, setCopied] = useState(false)

  if (!open) return null

  const pitchText = [
    `IYED OMRI (IYVER) — ATHLETE PROFILE & MEDIA SHEET`,
    `Socials: IG / TikTok @iyed._.omri | GitHub @iyedomri`,
    `Origin: Monastir Team, Tunisia | Age: 18 | Record: 8-0 (Amateur)`,
    `Specs: 63 kg (Lightweight–Welterweight) | Height: 184 cm | Reach: 187 cm`,
    `Stance & Style: Southpaw (Switch-Hitter) | Boxer-Puncher`,
    `Background: Competed in boxing & other combat sports; Former Coach, Foussana Boxing Team (1 year) — practical coaching experience, without formal coaching certification`,
    `Academics & Languages: 1st-Year CS Student | Arabic, French, English, German (basic)`,
    `Email: ${FIGHTER_PROFILE.email} | WhatsApp: ${FIGHTER_PROFILE.whatsappDisplay}`,
  ].join('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pitchText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore if clipboard unavailable
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        id="media-kit-printable"
        className="relative my-8 w-full max-w-2xl border border-[#D4AF37]/40 bg-[#0B0B10] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
              {t.subtitle}
            </span>
            <h3 className="font-display mt-1 text-3xl text-[#F4F2ED] sm:text-4xl">
              {t.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#F4F2ED] hover:border-[#D4AF37] hover:text-[#D4AF37] print:hidden"
            aria-label={t.closeBtn}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <img
              src="/images/iyed-bw-guard.jpg"
              alt="Iyed Omri press portrait"
              className="aspect-[3/4] w-full border border-white/15 object-cover object-[50%_18%]"
            />
          </div>

          <div className="space-y-4 sm:col-span-8">
            <div>
              <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                {t.bioLabel}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8D7D0] sm:text-sm">
                {t.bioSummary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 border border-white/10 bg-[#101016] p-3 text-xs">
              <div>
                <span className="text-[#8E8F99]">Record:</span>{' '}
                <strong className="text-[#D4AF37]">{FIGHTER_PROFILE.record}</strong>
              </div>
              <div>
                <span className="text-[#8E8F99]">Weight:</span>{' '}
                <strong className="text-[#F4F2ED]">{FIGHTER_PROFILE.currentWeight}</strong>
              </div>
              <div>
                <span className="text-[#8E8F99]">Height / Reach:</span>{' '}
                <strong className="text-[#F4F2ED]">184 / 187 cm</strong>
              </div>
              <div>
                <span className="text-[#8E8F99]">Stance:</span>{' '}
                <strong className="text-[#F4F2ED]">
                  {lang === 'ar' ? 'أعسر / Switch' : 'Southpaw / Switch'}
                </strong>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                {t.backgroundLabel}
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#D6D5CE]">
                {t.backgroundItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#D4AF37]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
                {t.lookingForLabel}
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#E2DFD6]">
                {t.lookingForItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#D4AF37]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-3 font-mono-tech text-[11px] text-[#9B9CA6]" dir="ltr">
              IG/TT: @iyed._.omri · Email: {FIGHTER_PROFILE.email} · WA: {FIGHTER_PROFILE.whatsappDisplay}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4 print:hidden">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 border border-white/20 bg-[#14141D] px-4 py-2 text-xs font-bold tracking-wider text-[#F4F2ED] uppercase hover:border-[#D4AF37]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#D4AF37]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? t.copiedBtn : t.copyBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#D4AF37] px-4 py-2 text-xs font-bold tracking-wider text-[#070709] uppercase hover:bg-[#e5c459]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{t.printBtn}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
