import { useEffect, useState } from 'react'
import { Check, Code2, Copy, Info, Instagram, Mail, MessageCircle } from 'lucide-react'
import { FIGHTER_PROFILE, type InquiryIntent } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface ContactHubProps {
  t: TranslationContent['contact']
  selectedIntent: InquiryIntent
  selectedTopic: string
  onChangeIntent: (intent: InquiryIntent) => void
}

export function ContactHub({
  t,
  selectedIntent,
  selectedTopic,
  onChangeIntent,
}: ContactHubProps) {
  const [name, setName] = useState('')
  const [org, setOrg] = useState('')
  const [topic, setTopic] = useState(selectedTopic)
  const [message, setMessage] = useState('')
  const [copiedMsg, setCopiedMsg] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    if (selectedTopic) setTopic(selectedTopic)
  }, [selectedTopic])

  const currentIntentMeta =
    t.intents.find((i) => i.id === selectedIntent) ?? t.intents[0]

  const buildPayload = () => {
    const lines = [
      `[${currentIntentMeta.label}] Message for Iyed Omri (IYVER)`,
      name.trim() ? `Name: ${name.trim()}` : '',
      org.trim() ? `Brand/Gym/Org: ${org.trim()}` : '',
      topic.trim() ? `Topic: ${topic.trim()}` : '',
      message.trim() ? `Details: ${message.trim()}` : '',
    ].filter(Boolean)
    return lines.join('\n')
  }

  const whatsappUrl = `https://wa.me/${FIGHTER_PROFILE.whatsappDigits}?text=${encodeURIComponent(
    buildPayload()
  )}`

  const mailtoUrl = `mailto:${FIGHTER_PROFILE.email}?subject=${encodeURIComponent(
    `[${currentIntentMeta.label}] ${topic.trim() || 'Inquiry for Iyed Omri (IYVER)'}`
  )}&body=${encodeURIComponent(buildPayload())}`

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildPayload())
      setCopiedMsg(true)
      setTimeout(() => setCopiedMsg(false), 2200)
    } catch {
      // Clipboard fallback ignored if blocked
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FIGHTER_PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard fallback ignored if blocked
    }
  }

  return (
    <section id="contact" className="border-b border-white/10 bg-[#070709] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
            {t.eyebrow}
          </span>
          <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#9B9CA6]">{t.subtitle}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Inquiry Builder */}
          <div className="border border-white/12 bg-[#0C0C12] p-5 sm:p-7 lg:col-span-7">
            <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {t.intents.map((intent) => {
                const active = intent.id === selectedIntent
                return (
                  <button
                    key={intent.id}
                    type="button"
                    onClick={() => onChangeIntent(intent.id)}
                    className={`cursor-pointer border px-3 py-2.5 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070709]'
                        : 'border-white/12 bg-[#111118] text-[#B8B8C0] hover:border-white/30 hover:text-[#F4F2ED]'
                    }`}
                  >
                    {intent.label}
                  </button>
                )
              })}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#C8C7C2]">
                  {t.form.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.form.namePlaceholder}
                  className="w-full border border-white/15 bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder-[#646572] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#C8C7C2]">
                  {t.form.orgLabel}
                </label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={t.form.orgPlaceholder}
                  className="w-full border border-white/15 bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder-[#646572] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#C8C7C2]">
                {t.form.topicLabel}
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={currentIntentMeta.placeholderTopic}
                className="w-full border border-white/15 bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder-[#646572] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-[#C8C7C2]">
                {t.form.messageLabel}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.form.messagePlaceholder}
                className="w-full resize-y border border-white/15 bg-[#070709] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder-[#646572] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#070709] uppercase transition-colors hover:bg-[#e5c459]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.form.whatsappBtn}</span>
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#12121A] px-5 py-3 text-xs font-bold tracking-wider text-[#F4F2ED] uppercase transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Mail className="h-4 w-4" />
                <span>{t.form.emailBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/10 px-4 py-3 text-xs font-semibold text-[#A8A9B3] transition-colors hover:border-white/30 hover:text-[#F4F2ED]"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span className="text-[#D4AF37]">{t.form.copiedFeedback}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.form.copyMsgBtn}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-[#8E8F99]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span>{t.handoffNote}</span>
            </div>
          </div>

          {/* Direct Links Card */}
          <div className="flex flex-col justify-between border border-white/12 bg-[#0C0C12] p-5 sm:p-7 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-[#F4F2ED]">
                {t.directTitle}
              </h3>
              <p className="mt-1 text-xs text-[#9B9CA6]">{t.directNote}</p>

              <div className="mt-5 space-y-3">
                <a
                  href={`https://wa.me/${FIGHTER_PROFILE.whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-white/10 bg-[#111118] px-4 py-3.5 transition-colors hover:border-[#D4AF37]/60"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-widest text-[#8E8F99]">
                        WHATSAPP
                      </div>
                      <div className="text-sm font-semibold text-[#F4F2ED]" dir="ltr">
                        {FIGHTER_PROFILE.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#D4AF37]">OPEN</span>
                </a>

                <div className="flex items-center justify-between border border-white/10 bg-[#111118] px-4 py-3.5">
                  <a
                    href={`mailto:${FIGHTER_PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] tracking-widest text-[#8E8F99]">
                        EMAIL
                      </div>
                      <div className="truncate text-sm font-semibold text-[#F4F2ED]" dir="ltr">
                        {FIGHTER_PROFILE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono-tech ms-3 cursor-pointer border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-[#E2DFD6] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    {copiedEmail ? '✓' : t.copyEmailBtn}
                  </button>
                </div>

                <a
                  href={FIGHTER_PROFILE.socials.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-white/10 bg-[#111118] px-4 py-3.5 transition-colors hover:border-[#D4AF37]/60"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#D4AF37]" />
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-widest text-[#8E8F99]">
                        INSTAGRAM &amp; TIKTOK
                      </div>
                      <div className="text-sm font-semibold text-[#F4F2ED]" dir="ltr">
                        {FIGHTER_PROFILE.handle}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#D4AF37]">FOLLOW</span>
                </a>

                <a
                  href={FIGHTER_PROFILE.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-white/10 bg-[#111118] px-4 py-3.5 transition-colors hover:border-[#D4AF37]/60"
                >
                  <div className="flex items-center gap-3">
                    <Code2 className="h-4 w-4 text-[#D4AF37]" />
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-widest text-[#8E8F99]">
                        GITHUB (CS)
                      </div>
                      <div className="text-sm font-semibold text-[#F4F2ED]" dir="ltr">
                        github.com/iyedomri
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#D4AF37]">VIEW</span>
                </a>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4 text-xs text-[#8E8F99]">
              Monastir, Tunisia · Arabic · French · English · German (basic)
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
