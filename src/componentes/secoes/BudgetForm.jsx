import { useState } from 'react'
import { Send } from 'lucide-react'
import { DESTINOS_FORM, waLink } from '../../js/site'
import SectionHeading from '../layout/SectionHeading'

const inputClass =
  'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 outline-none transition-colors focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'

const initialState = {
  nome: '',
  whatsapp: '',
  destino: DESTINOS_FORM[0],
  data: '',
  passageiros: '',
  embarque: '',
  mensagem: '',
}

export default function BudgetForm() {
  const [form, setForm] = useState(initialState)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      'Olá! Gostaria de solicitar um orçamento de viagem.',
      '',
      `Nome: ${form.nome}`,
      `WhatsApp: ${form.whatsapp}`,
      `Destino desejado: ${form.destino}`,
      form.data && `Data da viagem: ${form.data}`,
      form.passageiros && `Quantidade de passageiros: ${form.passageiros}`,
      form.embarque && `Cidade de embarque: ${form.embarque}`,
      form.mensagem && `Mensagem: ${form.mensagem}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="orcamento" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Orçamento rápido"
          title="Vamos montar sua viagem?"
          description="Preencha os dados abaixo e envie direto para o nosso WhatsApp. Respondemos rapidinho!"
        />

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid grid-cols-1 gap-5 rounded-3xl border border-ink-100 bg-ink-50/50 p-6 shadow-sm sm:grid-cols-2 sm:p-10"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="nome" className="text-sm font-semibold text-ink-800">
              Nome
            </label>
            <input
              id="nome"
              required
              className={inputClass}
              placeholder="Seu nome completo"
              value={form.nome}
              onChange={update('nome')}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="whatsapp" className="text-sm font-semibold text-ink-800">
              WhatsApp
            </label>
            <input
              id="whatsapp"
              required
              type="tel"
              className={inputClass}
              placeholder="(00) 00000-0000"
              value={form.whatsapp}
              onChange={update('whatsapp')}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="destino" className="text-sm font-semibold text-ink-800">
              Destino desejado
            </label>
            <select id="destino" className={inputClass} value={form.destino} onChange={update('destino')}>
              {DESTINOS_FORM.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="data" className="text-sm font-semibold text-ink-800">
              Data da viagem
            </label>
            <input id="data" type="date" className={inputClass} value={form.data} onChange={update('data')} />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="passageiros" className="text-sm font-semibold text-ink-800">
              Quantidade de passageiros
            </label>
            <input
              id="passageiros"
              type="number"
              min="1"
              className={inputClass}
              placeholder="Ex: 2"
              value={form.passageiros}
              onChange={update('passageiros')}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="embarque" className="text-sm font-semibold text-ink-800">
              Cidade de embarque
            </label>
            <input
              id="embarque"
              className={inputClass}
              placeholder="Ex: São Paulo"
              value={form.embarque}
              onChange={update('embarque')}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="mensagem" className="text-sm font-semibold text-ink-800">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="Conte um pouco mais sobre a viagem dos seus sonhos"
              value={form.mensagem}
              onChange={update('mensagem')}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-terracotta-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-600 hover:shadow-terracotta-500/40 sm:col-span-2"
          >
            <Send className="h-[1.1em] w-[1.1em]" strokeWidth={2.25} />
            Enviar pelo WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
