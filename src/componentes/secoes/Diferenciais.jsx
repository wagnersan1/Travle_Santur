import {
  HeartHandshake,
  MapPinned,
  Languages,
  LifeBuoy,
  PackageCheck,
  Sparkles,
  CreditCard,
  ShieldCheck,
} from 'lucide-react'
import { DIFERENCIAIS } from '../../js/site'
import SectionHeading from '../layout/SectionHeading'

const ICONS = [HeartHandshake, MapPinned, Languages, LifeBuoy, PackageCheck, Sparkles, CreditCard, ShieldCheck]

export default function Diferenciais() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Por que viajar com a Travel Santur"
          description="Muito mais do que passagens e hotéis — cuidamos de cada detalhe para que sua única preocupação seja aproveitar."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIFERENCIAIS.map((item, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-2xl border border-ink-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg hover:shadow-ink-950/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink-950">
                  <Icon className="h-5.5 w-5.5 text-rose-400" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-ink-950">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700/75">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
