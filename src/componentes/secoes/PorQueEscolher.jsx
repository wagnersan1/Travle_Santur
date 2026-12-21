import { Award, Users, BadgePercent, Wand2, Zap, MapPin } from 'lucide-react'
import { POR_QUE_ESCOLHER } from '../../js/site'
import SectionHeading from '../layout/SectionHeading'

const ICONS = [Award, Users, BadgePercent, Wand2, Zap, MapPin]

export default function PorQueEscolher() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Confiança"
          title="Por que escolher a Travel Santur?"
          light
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {POR_QUE_ESCOLHER.map((item, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <div key={item.title} className="flex flex-col gap-4 bg-ink-950 p-8">
                <Icon className="h-8 w-8 text-rose-400" strokeWidth={1.5} />
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-100/70">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
