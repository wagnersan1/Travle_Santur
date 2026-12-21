import { CRUZEIROS } from '../../js/site'
import { useCatalogo, destinoParaCard } from '../../js/hooks/useCatalogo'
import SectionHeading from '../layout/SectionHeading'
import ImagemDestino from '../layout/ImagemDestino'
import { abrirProduto } from '../../js/hooks/useReserva'
import { produtoDeCard } from '../../js/produto'

export default function Cruzeiros() {
  // Usa os itens da planilha; se não houver (ou a API falhar), mostra os cruzeiros fixos.
  const { itens } = useCatalogo('cruzeiros')
  const cards = itens.length
    ? itens.map((d) => ({ key: d.id, ...destinoParaCard(d) }))
    : CRUZEIROS.map((c) => ({ key: c.title, ...c }))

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
          {cards.map((c) => (
            <div
              key={c.key}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-400/30"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <ImagemDestino src={c.image} theme="costa" label={c.title} />
              </div>
              <div className="flex flex-1 flex-col gap-5 p-6">
                {c.image && <h3 className="font-heading text-lg font-semibold text-white">{c.title}</h3>}
                <p className="line-clamp-5 text-sm leading-relaxed text-ink-100/80">{c.description}</p>
                {c.price && <p className="text-base font-bold text-rose-300">{c.price}</p>}
                <button
                  type="button"
                  onClick={() => abrirProduto(c.produto ? { ...c.produto, theme: 'costa' } : produtoDeCard({ ...c, theme: 'costa' }))}
                  className="inline-flex w-full items-center justify-center rounded-full bg-rose-500 px-6 py-3 font-sans text-sm font-semibold text-ink-950 shadow-lg shadow-rose-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-400"
                >
                  Solicitar Orçamento
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
