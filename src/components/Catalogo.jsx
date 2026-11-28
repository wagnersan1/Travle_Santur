import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'
import { useCatalogo, destinoParaCard } from '../hooks/useCatalogo'

/**
 * Itens PUBLISHED do catálogo cuja categoria não pertence a nenhuma seção
 * (ver CATEGORIAS_SECOES em src/data/site.js). Se não houver nenhum, ou a
 * API falhar, a seção não aparece.
 */
export default function Catalogo() {
  const { status, itens } = useCatalogo('outros')
  if (status !== 'ready' || itens.length === 0) return null

  return (
    <section id="pacotes" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Catálogo"
          title="Pacotes e experiências em destaque"
          description="Opções atualizadas pela nossa equipe. Consulte disponibilidade e valores pelo WhatsApp."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map((d) => (
            <DestinationCard key={d.id} {...destinoParaCard(d)} />
          ))}
        </div>
      </div>
    </section>
  )
}
