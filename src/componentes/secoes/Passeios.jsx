import { TOURS } from '../../js/site'
import { useCatalogo, destinoParaCard } from '../../js/hooks/useCatalogo'
import SectionHeading from '../layout/SectionHeading'
import DestinationCard from '../layout/DestinationCard'

export default function Passeios() {
  // Itens da planilha: categoria de passeio + os que não pertencem a nenhuma outra seção.
  // Se houver algum, eles substituem os passeios fixos (mesma regra de Brasil, Cruzeiros e Internacional).
  const { itens: passeios } = useCatalogo('passeios')
  const { itens: outros } = useCatalogo('outros')
  const daPlanilha = [...passeios, ...outros]
  const cards = daPlanilha.length
    ? daPlanilha.map((d) => ({ key: d.id, ...destinoParaCard(d) }))
    : TOURS.map((t) => ({ key: t.title, ...t }))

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
