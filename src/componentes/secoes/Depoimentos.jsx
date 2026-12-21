import { Star, Quote, ExternalLink } from 'lucide-react'
import { DEPOIMENTOS } from '../../js/site'
import { useGoogleReviews } from '../../js/hooks/useGoogleReviews'
import SectionHeading from '../layout/SectionHeading'
import WhatsAppButton from '../layout/WhatsAppButton'

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function Depoimentos() {
  const { status, reviews, rating, total, mapsUrl } = useGoogleReviews()

  const items =
    status === 'ready' && reviews.length > 0
      ? reviews.slice(0, 6).map((r) => ({
          name: r.authorAttribution?.displayName || 'Cliente Google',
          photo: r.authorAttribution?.photoURI,
          location: r.relativePublishTimeDescription || 'Avaliação no Google',
          rating: r.rating,
          text: r.text,
        }))
      : DEPOIMENTOS

  const displayRating = status === 'ready' && rating ? rating.toFixed(1) : '4.9'
  const displayTotal = status === 'ready' && total ? `${total} ` : ''

  return (
    <section id="depoimentos" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem viajou com a gente conta"
          description="Avaliações reais de clientes que confiaram na Travel Santur para viver experiências inesquecíveis."
        />

        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="flex text-rose-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5" fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <span className="text-sm font-semibold text-ink-800">
            {displayRating}/5 · {displayTotal}avaliações no Google
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d) => (
            <div
              key={d.name + d.text}
              className="flex flex-col gap-4 rounded-2xl border border-ink-100 bg-white p-6 shadow-sm shadow-ink-950/5"
            >
              <Quote className="h-6 w-6 text-rose-400" fill="currentColor" strokeWidth={0} />
              <div className="flex text-rose-500">
                {Array.from({ length: Math.round(d.rating) }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-ink-800/90">&ldquo;{d.text}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-ink-100 pt-4">
                {d.photo ? (
                  <img src={d.photo} alt={d.name} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                ) : (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-900 text-xs font-semibold text-rose-300">
                    {initials(d.name)}
                  </span>
                )}
                <div>
                  <p className="text-sm font-semibold text-ink-950">{d.name}</p>
                  <p className="text-xs text-ink-700/70">{d.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            message="Olá! Vi os depoimentos no site e quero solicitar um orçamento."
            variant="primary"
            size="lg"
            icon={false}
          >
            Quero Viver Essa Experiência
          </WhatsAppButton>
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 transition-colors hover:text-terracotta-500"
            >
              Ver todas no Google <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
