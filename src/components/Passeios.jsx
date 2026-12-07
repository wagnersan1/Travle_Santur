import { TOURS } from '../data/site'
import { useCatalogo, destinoParaCard } from '../hooks/useCatalogo'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'

function chave(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

export default function Passeios() {
  // Itens da planilha: categoria de passeio + os que não pertencem a nenhuma outra seção.
  const { itens: passeios } = useCatalogo('passeios')
  const { itens: outros } = useCatalogo('outros')
  const daPlanilha = [...passeios, ...outros].map((d) => ({ key: d.id, ...destinoParaCard(d) }))

  // Depois vêm os passeios fixos, sem repetir nomes que já vieram da planilha.
  const nomes = new Set(daPlanilha.map((c) => chave(c.title)))
  const fixos = TOURS.filter((t) => !nomes.has(chave(t.title))).map((t) => ({ key: t.title, ...t }))
  const cards = [...daPlanilha, ...fixos]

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
