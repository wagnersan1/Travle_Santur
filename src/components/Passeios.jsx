import { TOURS } from '../data/site'
import { useCatalogo, destinoParaCard } from '../hooks/useCatalogo'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'

export default function Passeios() {
  // Usa os itens da planilha; se não houver (ou a API falhar), mostra os passeios fixos.
  const { itens } = useCatalogo('passeios')
  const cards = itens.length ? itens.map((d) => ({ key: d.id, ...destinoParaCard(d) })) : TOURS.map((t) => ({ key: t.title, ...t }))

  return (
    <section id="passeios" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Buenos Aires"
          title="Passeios em Buenos Aires"
          description="Experiências selecionadas para você viver o melhor da cidade, do clássico ao exclusivo."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ key, ...card }) => (
            <DestinationCard key={key} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
