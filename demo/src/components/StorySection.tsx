import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import type { TranslationContent } from '../data/translations'

interface StorySectionProps {
  t: TranslationContent['story']
}

export function StorySection({ t }: StorySectionProps) {
  const [activeId, setActiveId] = useState(t.tabs[0]?.id ?? 'edge')
  const currentTab = t.tabs.find((tab) => tab.id === activeId) ?? t.tabs[0]

  return (
    <section id="story" className="border-b border-white/10 bg-[#0A0A0F] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A9B3] sm:text-base">
              {t.intro}
            </p>
          </div>

          <div className="border border-[#D4AF37]/30 bg-[#12110E] p-5 lg:col-span-5">
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#D4AF37]">
              {t.quoteTitle}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-[#F4F2ED] italic">
              {t.quoteBody}
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 grid grid-cols-3 gap-2">
              {t.tabs.map((tab) => {
                const isActive = tab.id === currentTab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveId(tab.id)}
                    className={`cursor-pointer border px-3 py-3 text-start transition-colors ${
                      isActive
                        ? 'border-[#D4AF37] bg-[#151410] text-[#F4F2ED]'
                        : 'border-white/10 bg-[#0E0E14] text-[#9B9CA6] hover:border-white/25 hover:text-[#F4F2ED]'
                    }`}
                  >
                    <span className="font-mono-tech block text-[10px] font-bold text-[#D4AF37]">
                      {tab.number}
                    </span>
                    <span className="mt-0.5 block text-xs font-bold sm:text-sm">
                      {tab.title}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="border border-white/10 bg-[#0E0E14] p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#F4F2ED] sm:text-2xl">
                {currentTab.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B8C0] sm:text-base">
                {currentTab.body}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {currentTab.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#E5E3DC]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden border border-white/12 bg-[#0C0C10]">
              <img
                src="/images/iyed-gym-guard.jpg"
                alt="Iyed Omri in boxing gym with hand wraps raised in guard"
                className="h-full w-full object-cover object-[50%_35%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/85 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between border-t border-white/15 pt-3">
                <span className="font-mono-tech text-[11px] tracking-widest text-[#F4F2ED]">
                  MONASTIR · TUNISIA
                </span>
                <span className="font-mono-tech text-[11px] text-[#D4AF37]">
                  CHAPTER 01
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
