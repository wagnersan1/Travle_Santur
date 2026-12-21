import WhatsAppButton from '../layout/WhatsAppButton'
import PlaceholderImage from '../layout/PlaceholderImage'

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <PlaceholderImage theme="vinicolas" className="absolute inset-0 h-full w-full" watermark />
      <div className="absolute inset-0 bg-ink-950/75" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <h2 className="text-balance font-heading text-3xl font-semibold text-white sm:text-4xl">
          Não encontrou o pacote ideal?
        </h2>
        <p className="text-balance text-lg text-ink-50/85">
          Nós montamos sua viagem personalizada, do jeitinho que você imagina.
        </p>
        <WhatsAppButton
          message="Olá! Não encontrei o pacote ideal no site e gostaria de montar uma viagem personalizada."
          variant="rose"
          size="lg"
          icon={false}
        >
          Solicitar Orçamento
        </WhatsAppButton>
      </div>
    </section>
  )
}
