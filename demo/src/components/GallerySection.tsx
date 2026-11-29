import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, FileText, Maximize2, X } from 'lucide-react'
import { GALLERY_PHOTOS, type Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface GallerySectionProps {
  lang: Language
  t: TranslationContent['gallery']
  onOpenMediaKit: () => void
}

export function GallerySection({ lang, t, onOpenMediaKit }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedIndex])

  const selectedPhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null

  return (
    <section id="gallery" className="border-b border-white/10 bg-[#070709] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-wide text-[#F4F2ED] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9B9CA6]">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenMediaKit}
            className="inline-flex cursor-pointer items-center gap-2 self-start border border-[#D4AF37]/50 bg-[#14130E] px-4 py-2.5 text-xs font-bold tracking-wider text-[#D4AF37] uppercase transition-colors hover:bg-[#D4AF37] hover:text-[#070709] md:self-auto"
          >
            <FileText className="h-4 w-4" />
            {t.pressButton}
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative cursor-pointer overflow-hidden border border-white/12 bg-[#0D0D12] text-start transition-colors hover:border-[#D4AF37]/60"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{ objectPosition: photo.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-90" />

                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-[#070709]/70 text-[#F4F2ED] opacity-80 transition-opacity group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>

                <div className="absolute right-3 bottom-3 left-3">
                  <span className="font-mono-tech text-[10px] font-bold tracking-widest text-[#D4AF37]">
                    {photo.tag[lang]}
                  </span>
                  <p className="mt-1 text-xs leading-snug text-[#F4F2ED]">
                    {photo.caption[lang]}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl border border-white/15 bg-[#0B0B10] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="font-mono-tech text-xs tracking-widest text-[#D4AF37]">
                {selectedPhoto.tag[lang]} · {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#F4F2ED] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                aria-label="Close image preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[72vh] items-center justify-center overflow-hidden bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 px-1">
              <p className="text-xs text-[#D6D5CE] sm:text-sm">
                {selectedPhoto.caption[lang]}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#F4F2ED] hover:border-[#D4AF37]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#F4F2ED] hover:border-[#D4AF37]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
