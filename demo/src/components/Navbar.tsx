import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { Language } from '../data/fighter'
import type { TranslationContent } from '../data/translations'

interface NavbarProps {
  lang: Language
  onChangeLang: (lang: Language) => void
  t: TranslationContent['nav']
}

export function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#tape', label: t.tape },
    { href: '#story', label: t.story },
    { href: '#gallery', label: t.training },
    { href: '#sponsors', label: t.sponsors },
    { href: '#support', label: t.support },
  ]

  const langOptions: Array<{ code: Language; label: string }> = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center border border-[#D4AF37]/60 bg-[#121218] text-xs font-bold tracking-widest text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#070709]">
            IY
          </div>
          <div className="leading-none">
            <span className="font-display block text-xl tracking-wider text-[#F4F2ED]">
              IYED OMRI
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9B9CA6]">
              IYVER · 8–0 · 63 KG
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wider text-[#9B9CA6] uppercase transition-colors hover:text-[#F4F2ED]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center border border-white/10 bg-[#101016] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {langOptions.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`font-mono-tech cursor-pointer px-2 py-1 text-[11px] font-semibold transition-colors ${
                  lang === opt.code
                    ? 'bg-[#D4AF37] text-[#070709]'
                    : 'text-[#9B9CA6] hover:text-[#F4F2ED]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden bg-[#D4AF37] px-4 py-2 text-xs font-bold tracking-wider text-[#070709] uppercase transition-colors hover:bg-[#e4c253] sm:inline-flex"
          >
            {t.cta}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/10 bg-[#101016] text-[#F4F2ED] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0A0A0F] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 pb-2 text-sm font-medium text-[#F4F2ED]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center bg-[#D4AF37] px-4 py-2.5 text-xs font-bold tracking-wider text-[#070709] uppercase"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
