import { BRASIL_DESTINOS } from '../../js/site'
import { useCatalogo, destinoParaCard } from '../../js/hooks/useCatalogo'
import SectionHeading from '../layout/SectionHeading'
import DestinationCard from '../layout/DestinationCard'

export default function Brasil() {
  // Usa os itens da planilha; se não houver (ou a API falhar), mostra os destinos fixos.
  const { itens } = useCatalogo('brasil')
  const cards = itens.length
    ? itens.map((d) => ({ key: d.id, ...destinoParaCard(d) }))
    : BRASIL_DESTINOS.map((d) => ({ key: d.title, ...d }))

  return (
    <section id="brasil" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pacotes"
          title="Brasil"
          description="Praias, montanhas e destinos incríveis pelo nosso país, com toda a comodidade de um pacote completo."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ key, ...card }) => (
            <DestinationCard key={key} {...card} ctaLabel="Quero esse Pacote" ctaVariant="outlineNavy" />
          ))}
        </div>
      </div>
    </section>
  )
}
