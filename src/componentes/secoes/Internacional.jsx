import { INTERNACIONAL } from '../../js/site'
import { useCatalogo, destinoParaCard } from '../../js/hooks/useCatalogo'
import SectionHeading from '../layout/SectionHeading'
import DestinationCard from '../layout/DestinationCard'

export default function Internacional() {
  // Usa os itens da planilha; se não houver (ou a API falhar), mostra os destinos fixos.
  const { itens } = useCatalogo('internacional')
  const cards = itens.length
    ? itens.map((d) => ({ key: d.id, ...destinoParaCard(d) }))
    : INTERNACIONAL.map((d) => ({ key: d.title, ...d }))

  return (
    <section id="internacional" className="bg-ink-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Além das fronteiras"
          title="Pacotes Internacionais"
          description="Do mundo mágico da Disney ao Caribe paradisíaco — viagens internacionais sob medida para você."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ key, ...card }) => (
            <DestinationCard
              key={key}
              {...card}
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
