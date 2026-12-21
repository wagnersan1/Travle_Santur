import { Plane, Hotel, Bus, Music4, MapPinned, Sailboat, UtensilsCrossed, Languages } from 'lucide-react'
import SectionHeading from '../layout/SectionHeading'
import WhatsAppButton from '../layout/WhatsAppButton'
import PlaceholderImage from '../layout/PlaceholderImage'

const ITENS = [
  { icon: Plane, label: 'Passagens Aéreas' },
  { icon: Hotel, label: 'Hotel' },
  { icon: Bus, label: 'Traslados' },
  { icon: Music4, label: 'Show de Tango' },
  { icon: MapPinned, label: 'City Tour' },
  { icon: Sailboat, label: 'Passeio ao Tigre' },
  { icon: UtensilsCrossed, label: 'Experiências gastronômicas' },
  { icon: Languages, label: 'Atendimento em português' },
]

export default function BuenosAiresCompleta() {
  return (
    <section id="buenos-aires" className="bg-ink-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Nosso pacote principal"
          title="Buenos Aires Completa"
          description="Tudo o que você precisa para viver Buenos Aires sem preocupação, em um único pacote pensado do início ao fim."
          light
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          <PlaceholderImage
            theme="obelisco"
            label="Buenos Aires Completa"
            className="h-[22rem] w-full rounded-3xl shadow-2xl shadow-black/40 sm:h-[28rem]"
            iconClassName="h-40 w-40"
          />

          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              {ITENS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-500/15">
                    <Icon className="h-5 w-5 text-rose-400" strokeWidth={1.75} />
                  </span>
                  <span className="text-sm font-medium text-white/90">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton
                href="#orcamento"
                variant="primary"
                size="lg"
                icon={false}
              >
                Montar Minha Viagem
              </WhatsAppButton>
              <WhatsAppButton
                href="#orcamento"
                variant="outline"
                size="lg"
                icon={false}
              >
                Solicitar Orçamento
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
