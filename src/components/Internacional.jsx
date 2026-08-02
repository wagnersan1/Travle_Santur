import { INTERNACIONAL } from '../data/site'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'

export default function Internacional() {
  return (
    <section id="internacional" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Além das fronteiras"
          title="Pacotes Internacionais"
          description="Do mundo mágico da Disney ao Caribe paradisíaco — viagens internacionais sob medida para você."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INTERNACIONAL.map((destino) => (
            <DestinationCard
              key={destino.title}
              {...destino}
              theme="internacional"
              ctaLabel="Quero esse Pacote"
              ctaVariant="outlineNavy"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
