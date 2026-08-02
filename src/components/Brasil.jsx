import { BRASIL_DESTINOS } from '../data/site'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'

export default function Brasil() {
  return (
    <section id="brasil" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pacotes"
          title="Brasil"
          description="Praias, montanhas e destinos incríveis pelo nosso país, com toda a comodidade de um pacote completo."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRASIL_DESTINOS.map((destino) => (
            <DestinationCard key={destino.title} {...destino} ctaLabel="Quero esse Pacote" ctaVariant="outlineNavy" />
          ))}
        </div>
      </div>
    </section>
  )
}
