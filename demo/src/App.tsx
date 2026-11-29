import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { BioQuickLinks } from './components/BioQuickLinks'
import { TaleOfTheTape } from './components/TaleOfTheTape'
import { StorySection } from './components/StorySection'
import { GallerySection } from './components/GallerySection'
import { SponsorSection } from './components/SponsorSection'
import { CoachingSection } from './components/CoachingSection'
import { BeyondTheRing } from './components/BeyondTheRing'
import { ContactHub } from './components/ContactHub'
import { MediaKitModal } from './components/MediaKitModal'
import type { InquiryIntent, Language } from './data/fighter'
import { TRANSLATIONS } from './data/translations'

export function App() {
  const [lang, setLang] = useState<Language>('en')
  const [selectedIntent, setSelectedIntent] = useState<InquiryIntent>('sponsor')
  const [selectedTopic, setSelectedTopic] = useState('')
  const [mediaKitOpen, setMediaKitOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = TRANSLATIONS[lang]

  const handleSelectPackageOrService = (intent: InquiryIntent, topic: string) => {
    setSelectedIntent(intent)
    setSelectedTopic(topic)
  }

  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F2ED]">
      <Navbar lang={lang} onChangeLang={setLang} t={t.nav} />

      <main>
        <Hero
          lang={lang}
          t={t.hero}
          onSelectIntent={(intent) => setSelectedIntent(intent)}
          onOpenMediaKit={() => setMediaKitOpen(true)}
        />

        <BioQuickLinks
          t={t.quickLinks}
          onSelectIntent={(intent) => setSelectedIntent(intent)}
        />

        <TaleOfTheTape lang={lang} t={t.tape} />

        <StorySection t={t.story} />

        <GallerySection
          lang={lang}
          t={t.gallery}
          onOpenMediaKit={() => setMediaKitOpen(true)}
        />

        <SponsorSection
          t={t.sponsors}
          onChoosePackage={handleSelectPackageOrService}
        />

        <CoachingSection
          t={t.coaching}
          onChooseService={handleSelectPackageOrService}
        />

        <BeyondTheRing lang={lang} t={t.beyond} />

        <ContactHub
          t={t.contact}
          selectedIntent={selectedIntent}
          selectedTopic={selectedTopic}
          onChangeIntent={setSelectedIntent}
        />
      </main>

      <footer className="bg-[#050507] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-display text-lg tracking-wider text-[#F4F2ED]">
              {t.footer.tagline}
            </div>
            <div className="font-mono-tech mt-1 text-[10px] tracking-widest text-[#D4AF37]">
              {t.footer.demoNote}
            </div>
          </div>

          <div className="font-mono-tech text-xs text-[#7E7F8A]">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      <MediaKitModal
        open={mediaKitOpen}
        onClose={() => setMediaKitOpen(false)}
        lang={lang}
        t={t.mediaKit}
      />
    </div>
  )
}

export default App
