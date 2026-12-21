import { Mail, MapPin, Clock, MessageCircle, Phone } from 'lucide-react'
import { ADDRESS, BUSINESS_HOURS, CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, MAP_EMBED_SRC, NAV_LINKS, PHONE_DISPLAY, waLink } from '../../js/site'
import { InstagramIcon, FacebookIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="bg-ink-950 pt-16 text-ink-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <a href="#top" className="flex items-center gap-2">
              <img src="/assets/img/logos/logo.png" alt="Travel Santur" className="h-14 w-14 object-contain" />
              <span className="font-heading text-xl font-semibold text-white">
                Travel <span className="text-rose-400">Santur</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-ink-100/70">
              Especialistas em turismo receptivo em Buenos Aires para brasileiros. Criamos experiências
              inesquecíveis para a Argentina, Brasil e destinos internacionais.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 transition-colors hover:bg-rose-500 hover:text-ink-950"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 transition-colors hover:bg-rose-500 hover:text-ink-950"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={waLink('Olá! Vim pelo site da Travel Santur.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 transition-colors hover:bg-rose-500 hover:text-ink-950"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Navegação</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-ink-100/70 transition-colors hover:text-rose-300">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#minha-reserva" className="text-sm font-semibold text-rose-300 transition-colors hover:text-rose-200">
                  Minha reserva
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Contato</h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm text-ink-100/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                <a href={`tel:${PHONE_DISPLAY.replace(/[^+\d]/g, '')}`} className="transition-colors hover:text-rose-300">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-rose-300">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                <span>{BUSINESS_HOURS}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Nos encontre</h3>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Localização da Travel Santur"
                src={MAP_EMBED_SRC}
                width="100%"
                height="180"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-ink-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Travel Santur. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/politica-privacidade.html" className="transition-colors hover:text-rose-300">
              Política de Privacidade
            </a>
            <a href="/politica-cancelamento.html" className="transition-colors hover:text-rose-300">
              Política de Cancelamento e Reembolso
            </a>
            <a href="/exclusao-de-dados.html" className="transition-colors hover:text-rose-300">
              Exclusão de Dados
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
