import { CRUZEIROS } from '../data/site'
import SectionHeading from './SectionHeading'
import PlaceholderImage from './PlaceholderImage'
import WhatsAppButton from './WhatsAppButton'

export default function Cruzeiros() {
  return (
    <section id="cruzeiros" className="relative overflow-hidden bg-ink-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-ink-600/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experiência premium"
          title="Cruzeiros"
          description="Navegue com conforto e sofisticação — roteiros nacionais e internacionais para uma experiência única no mar."
          light
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CRUZEIROS.map((c) => (
            <div
              key={c.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-400/30"
            >
              <PlaceholderImage
                theme="costa"
                label={c.title}
                className="h-52 w-full transition-transform duration-500 group-hover:scale-[1.03]"
                iconClassName="h-16 w-16"
              />
              <div className="flex flex-1 flex-col gap-5 p-6">
                <p className="text-sm leading-relaxed text-ink-100/80">{c.description}</p>
                <WhatsAppButton
                  message={`Olá! Gostaria de saber mais sobre o cruzeiro: ${c.title}.`}
                  variant="rose"
                  size="md"
                  icon={false}
                  className="w-full"
                >
                  Solicitar Orçamento
                </WhatsAppButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
