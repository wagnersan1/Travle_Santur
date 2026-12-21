import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../js/site'
import WhatsAppButton from './WhatsAppButton'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-md shadow-ink-950/5 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <img src="/assets/img/logos/logo.png" alt="Travel Santur" className="h-14 w-14 object-contain sm:h-16 sm:w-16" />
          <span
            className={`font-heading text-xl font-semibold tracking-tight ${
              scrolled ? 'text-ink-950' : 'text-white'
            }`}
          >
            Travel Santur
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-ink-800 hover:text-terracotta-500' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton message="Olá! Gostaria de solicitar um orçamento de viagem." size="md">
            Falar no WhatsApp
          </WhatsAppButton>
        </div>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
            scrolled ? 'text-ink-900' : 'text-white'
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink-800"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <WhatsAppButton
            message="Olá! Gostaria de solicitar um orçamento de viagem."
            size="md"
            className="mt-5 w-full"
          >
            Falar no WhatsApp
          </WhatsAppButton>
        </div>
      )}
    </header>
  )
}
