import PlaceholderImage from './PlaceholderImage'
import WhatsAppButton from './WhatsAppButton'

export default function DestinationCard({ title, description, theme, ctaLabel = 'Consultar', ctaVariant = 'outlineNavy' }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm shadow-ink-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink-950/10">
      <PlaceholderImage
        theme={theme}
        label={title}
        className="h-48 w-full transition-transform duration-500 group-hover:scale-[1.03]"
        iconClassName="h-16 w-16"
      />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex-1">
          <h3 className="font-heading text-lg font-semibold text-ink-950">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-700/80">{description}</p>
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
