import { MapPin } from 'lucide-react'
import ImagemDestino from './ImagemDestino'
import WhatsAppButton from './WhatsAppButton'

export default function DestinationCard({
  title,
  description,
  theme,
  image,
  location,
  price,
  badge,
  ctaLabel = 'Consultar',
  ctaVariant = 'outlineNavy',
}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm shadow-ink-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink-950/10">
      <div className="relative h-48 w-full overflow-hidden">
        <ImagemDestino src={image} theme={theme} label={title} />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-800">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex-1">
          <h3 className="font-heading text-lg font-semibold text-ink-950">{title}</h3>
          {location && (
            <p className="mt-1 flex items-center gap-1 text-xs text-ink-700/70">
              <MapPin className="h-3.5 w-3.5" /> {location}
            </p>
          )}
          {description && (
            <p className="mt-1.5 line-clamp-4 text-sm leading-relaxed text-ink-700/80">{description}</p>
          )}
          {price && <p className="mt-3 text-base font-bold text-terracotta-500">{price}</p>}
        </div>
        <WhatsAppButton
          message={`Olá! Gostaria de consultar disponibilidade e valores para: ${title}.`}
          variant={ctaVariant}
          size="md"
          icon={false}
          className="w-full"
        >
          {ctaLabel}
        </WhatsAppButton>
      </div>
    </div>
  )
}
