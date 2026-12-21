import { Star, ShieldCheck, Sparkles } from 'lucide-react'
import WhatsAppButton from '../layout/WhatsAppButton'
import PlaceholderImage from '../layout/PlaceholderImage'
import HeroVideo from './HeroVideo'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      {/* Fundo ilustrado (o PlaceholderImage é "relative", por isso fica dentro de um absolute) */}
      <div className="absolute inset-0">
        <PlaceholderImage theme="hero" className="h-full w-full" watermark />
      </div>
      <HeroVideo />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/20 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8">
        <div className="flex items-center gap-2 animate-fade-up">
          <span className="flex items-center gap-1 rounded-full border border-rose-400/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> Especialistas em Buenos Aires
          </span>
        </div>

        <h1
          className="max-w-3xl text-balance font-heading text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl animate-fade-up"
          style={{ animationDelay: '80ms' }}
        >
          Sua próxima viagem <span className="text-rose-400">começa aqui.</span>
        </h1>

        <p
          className="max-w-xl text-balance text-lg text-ink-50/85 sm:text-xl animate-fade-up"
          style={{ animationDelay: '160ms' }}
        >
          Pacotes completos para Argentina, Brasil e destinos internacionais, com atendimento
          personalizado em português e suporte durante toda a sua viagem.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row animate-fade-up" style={{ animationDelay: '240ms' }}>
          <WhatsAppButton
            message="Olá! Gostaria de solicitar um orçamento de viagem."
            variant="primary"
            size="lg"
            icon={false}
          >
            Solicitar Orçamento
          </WhatsAppButton>
          <WhatsAppButton
            message="Olá! Gostaria de falar com um especialista da Travel Santur."
            variant="outline"
            size="lg"
          >
            Falar no WhatsApp
          </WhatsAppButton>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-6 animate-fade-up"
          style={{ animationDelay: '320ms' }}
        >
          <div className="flex items-center gap-2 text-white/90">
            <div className="flex text-rose-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-sm font-medium">Avaliações reais de clientes</span>
          </div>
          <div className="flex items-center gap-2 text-white/90">
            <ShieldCheck className="h-5 w-5 text-rose-400" />
            <span className="text-sm font-medium">Suporte antes, durante e depois da viagem</span>
          </div>
        </div>
      </div>
    </section>
  )
}
