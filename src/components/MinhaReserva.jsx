import { useEffect, useState } from 'react'
import { ArrowLeft, CheckCircle2, Clock, Loader2, MessageCircle, Search, XCircle } from 'lucide-react'
import { consultarReserva, reservasDoAparelho } from '../lib/pagamento'
import { formatarValor } from '../lib/produto'
import { waLink } from '../data/site'

const inputClass =
  'w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'

const PREFIXO = '#minha-reserva'

function codigoDoHash() {
  const h = decodeURIComponent(window.location.hash || '')
  return h.startsWith(PREFIXO + '/') ? h.slice(PREFIXO.length + 1).toUpperCase() : ''
}

const dataHora = (iso) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}

function Status({ status, texto }) {
  const ok = status === 'approved'
  const ruim = ['rejected', 'recusado', 'cancelled', 'refunded', 'charged_back'].includes(status)
  const Icone = ok ? CheckCircle2 : ruim ? XCircle : Clock
  const cor = ok ? 'bg-emerald-50 text-emerald-700' : ruim ? 'bg-rose-50 text-terracotta-600' : 'bg-amber-50 text-amber-700'
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${cor}`}>
      <Icone className="h-4 w-4" /> Pagamento {texto}
    </span>
  )
}

function Detalhe({ reserva }) {
  const itens = reserva.itens.filter((i) => !/^IVA /.test(i))
  const iva = reserva.itens.find((i) => /^IVA /.test(i))
  const wa = waLink(`Olá! Tenho uma reserva pelo site. Código: ${reserva.codigo} (${reserva.responsavel}).`)
  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-ink-100 bg-ink-50 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-700/70">Reserva</p>
          <p className="font-heading text-xl font-semibold text-ink-950">{reserva.codigo}</p>
        </div>
        <Status status={reserva.status} texto={reserva.statusTexto} />
      </div>
      <ul className="flex flex-col divide-y divide-ink-100 text-sm">
        {itens.map((linha, i) => {
          const [nome, ...resto] = linha.split(' | ')
          return (
            <li key={i} className="py-3 first:pt-0">
              <p className="font-semibold text-ink-950">{nome}</p>
              {resto.map((p, j) => (
                <p key={j} className="text-ink-700/80">
                  {p}
                </p>
              ))}
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col gap-1 border-t border-ink-100 pt-4 text-sm text-ink-700">
        {iva && <span>{iva.split(' | ')[0]}</span>}
        <span>
          Responsável: <b className="text-ink-900">{reserva.responsavel}</b>
        </span>
        <span>
          Pago com {reserva.meio} em {dataHora(reserva.criadoEm)}
        </span>
      </div>
      <div className="flex items-baseline justify-between border-t border-ink-100 pt-4">
        <span className="text-sm font-semibold text-ink-800">Total</span>
        <span className="text-2xl font-bold text-terracotta-500">{formatarValor(reserva.valor, reserva.moeda)}</span>
      </div>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
      >
        <MessageCircle className="h-4 w-4" /> Falar sobre esta reserva no WhatsApp
      </a>
    </div>
  )
}

export default function MinhaReserva() {
  const [aberta, setAberta] = useState(() => window.location.hash.startsWith(PREFIXO))
  const [codigo, setCodigo] = useState(codigoDoHash)
  const [email, setEmail] = useState('')
  const [reserva, setReserva] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [salvas, setSalvas] = useState(reservasDoAparelho)

  const buscar = async (c, e) => {
    setErro('')
    setReserva(null)
    setOcupado(true)
    try {
      setReserva(await consultarReserva(c, e))
    } catch (err) {
      setErro(err.message)
    } finally {
      setOcupado(false)
    }
  }

  useEffect(() => {
    const aoMudar = () => {
      const abrir = window.location.hash.startsWith(PREFIXO)
      setAberta(abrir)
      if (!abrir) return
      const c = codigoDoHash()
      const lista = reservasDoAparelho()
      setSalvas(lista)
      setReserva(null)
      setErro('')
      if (c) {
        setCodigo(c)
        const salva = lista.find((r) => r.codigo === c)
        if (salva) {
          setEmail(salva.email)
          buscar(c, salva.email)
        }
      }
    }
    aoMudar()
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  useEffect(() => {
    if (!aberta) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [aberta])

  if (!aberta) return null

  const fechar = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setAberta(false)
  }

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label="Minha reserva">
      <div className="sticky top-0 z-10 border-b border-ink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-5 py-4">
          <button type="button" onClick={fechar} className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 hover:text-terracotta-500">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </button>
          <span className="font-heading text-lg font-semibold text-ink-950">Minha reserva</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-8">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            buscar(codigo, email)
          }}
          className="flex flex-col gap-4 rounded-3xl border border-ink-100 p-5 sm:p-6"
        >
          <p className="text-sm text-ink-700">
            Digite o código que aparece na confirmação do pagamento (e no e-mail que enviamos) e o e-mail usado na reserva.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink-800">Código da reserva</span>
              <input
                className={inputClass}
                value={codigo}
                onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                placeholder="TS-20261211-AB12CD"
                autoComplete="off"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink-800">E-mail</span>
              <input className={inputClass} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </label>
          </div>
          {erro && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-terracotta-600">{erro}</p>}
          <button
            type="submit"
            disabled={ocupado}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-600 disabled:opacity-60"
          >
            {ocupado ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Consultar reserva
          </button>
        </form>

        {reserva && <Detalhe reserva={reserva} />}

        {salvas.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-lg font-semibold text-ink-950">Reservas feitas neste aparelho</h2>
            <ul className="flex flex-col gap-2">
              {salvas.map((r) => (
                <li key={r.codigo}>
                  <button
                    type="button"
                    onClick={() => {
                      setCodigo(r.codigo)
                      setEmail(r.email)
                      buscar(r.codigo, r.email)
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-ink-100 px-4 py-3 text-left text-sm hover:border-rose-300"
                  >
                    <span>
                      <span className="block font-semibold text-ink-950">{r.codigo}</span>
                      {r.descricao && <span className="block text-ink-700/80">{r.descricao}</span>}
                    </span>
                    <span className="shrink-0 text-xs text-ink-700/70">{dataHora(r.em)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
