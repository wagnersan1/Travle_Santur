import { TOURS } from '../data/site'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'

export default function Passeios() {
  return (
    <section id="passeios" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Buenos Aires"
          title="Passeios em Buenos Aires"
          description="Experiências selecionadas para você viver o melhor da cidade, do clássico ao exclusivo."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOURS.map((tour) => (
            <DestinationCard key={tour.title} {...tour} />
          ))}
        </div>
      </div>
    </section>
  )
}
