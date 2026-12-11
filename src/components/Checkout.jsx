import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, CheckCircle2, Copy, Loader2, Lock, MessageCircle, XCircle, Clock, Search } from 'lucide-react'
import { useReserva, fecharCheckout, esvaziarCarrinho } from '../hooks/useReserva'
import { formatarValor, mensagemReserva } from '../lib/produto'
import {
  buscarConfig,
  cotar,
  pagarMercadoPago,
  statusMercadoPago,
  criarPedidoPaypal,
  capturarPedidoPaypal,
  carregarScript,
  guardarReservaNoAparelho,
  abrirMinhaReserva,
} from '../lib/pagamento'
import { waLink } from '../data/site'

const inputClass =
  'w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'

const dataBR = (iso) => String(iso || '').split('-').reverse().join('/')

function pessoas(l) {
  return [
    `${l.adultos} adulto${l.adultos === 1 ? '' : 's'}`,
    l.criancas ? `${l.criancas} criança${l.criancas === 1 ? '' : 's'}` : '',
    l.bebes ? `${l.bebes} bebê${l.bebes === 1 ? '' : 's'}` : '',
  ]
    .filter(Boolean)
    .join(', ')
}

function Resumo({ itens, cotacao }) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-ink-100 bg-ink-50 p-5 sm:p-6">
      <h2 className="font-heading text-xl font-semibold text-ink-950">Sua reserva</h2>
      <ul className="flex flex-col divide-y divide-ink-100">
        {(cotacao ? cotacao.linhas : itens).map((l, i) => (
          <li key={i} className="py-3 text-sm first:pt-0">
            <p className="font-semibold text-ink-950">{l.nome}</p>
            <p className="text-ink-700/80">
              {dataBR(l.data)} · {pessoas(l)}
            </p>
            {l.hotel && <p className="text-xs text-ink-700/70">Hotel: {[l.hotel, l.endereco].filter(Boolean).join(' — ')}</p>}
            {cotacao && (
              <div className="mt-1 flex flex-col text-xs text-ink-700">
                {l.taxa > 0 && (
                  <>
                    <span>Serviço: {formatarValor(l.servico, cotacao.moeda)}</span>
                    <span>Transporte Palermo / fora do centro: {formatarValor(l.taxa, cotacao.moeda)}</span>
                  </>
                )}
                <span className="text-sm font-bold text-terracotta-500">{formatarValor(l.total, cotacao.moeda)}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      {cotacao && cotacao.iva > 0 && (
        <div className="flex flex-col gap-1 border-t border-ink-100 pt-4 text-sm text-ink-700">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatarValor(cotacao.subtotal, cotacao.moeda)}</span>
          </div>
          <div className="flex justify-between">
            <span>IVA ({cotacao.ivaPercentual}%)</span>
            <span>{formatarValor(cotacao.iva, cotacao.moeda)}</span>
          </div>
        </div>
      )}
      {cotacao && (
        <div className="flex items-baseline justify-between border-t border-ink-100 pt-4">
          <span className="text-sm font-semibold text-ink-800">Total a pagar</span>
          <span className="text-2xl font-bold text-terracotta-500">{formatarValor(cotacao.total, cotacao.moeda)}</span>
        </div>
      )}
    </div>
  )
}

/* ---------- Mercado Pago: Payment Brick (cartão e Pix sem sair do site) ---------- */

function BrickMercadoPago({ publicKey, total, email, onPagar }) {
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const pagarRef = useRef(onPagar)
  pagarRef.current = onPagar

  useEffect(() => {
    let controller = null
    let cancelado = false
    ;(async () => {
      try {
        await carregarScript('https://sdk.mercadopago.com/js/v2')
        if (cancelado) return
        const mp = new window.MercadoPago(publicKey, { locale: 'pt-BR' })
        controller = await mp.bricks().create('payment', 'mp-payment-brick', {
          initialization: { amount: total, payer: { email } },
          customization: {
            paymentMethods: { creditCard: 'all', debitCard: 'all', bankTransfer: 'all', maxInstallments: 12 },
            visual: { style: { theme: 'default', customVariables: { baseColor: '#c25646' } } },
          },
          callbacks: {
            onReady: () => !cancelado && setCarregando(false),
            onSubmit: ({ formData }) => pagarRef.current(formData),
            onError: (e) => console.error('Mercado Pago', e),
          },
        })
        if (cancelado) controller.unmount()
      } catch (e) {
        if (!cancelado) {
          setErro(e.message || 'Não foi possível abrir o pagamento.')
          setCarregando(false)
        }
      }
    })()
    return () => {
      cancelado = true
      try {
        if (controller) controller.unmount()
      } catch {
        /* já desmontado */
      }
    }
  }, [publicKey, total, email])

  return (
    <div>
      {carregando && (
        <p className="flex items-center gap-2 py-6 text-sm text-ink-700">
          <Loader2 className="h-4 w-4 animate-spin" /> Carregando pagamento seguro do Mercado Pago…
        </p>
      )}
      {erro && <p className="rounded-xl bg-white px-4 py-3 text-sm text-terracotta-600">{erro}</p>}
      <div id="mp-payment-brick" />
    </div>
  )
}

/* ---------- PayPal: botões (conta PayPal ou cartão internacional) ---------- */

function BotoesPaypal({ clientId, criar, capturar }) {
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const caixa = useRef(null)
  const fns = useRef({ criar, capturar })
  fns.current = { criar, capturar }

  useEffect(() => {
    let cancelado = false
    let botoes = null
    ;(async () => {
      try {
        await carregarScript(
          `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=USD&intent=capture&components=buttons`
        )
        if (cancelado || !caixa.current) return
        botoes = window.paypal.Buttons({
          style: { layout: 'vertical', shape: 'pill', label: 'pay' },
          createOrder: () => fns.current.criar(),
          onApprove: (data) => fns.current.capturar(data.orderID),
          onError: (e) => {
            console.error('PayPal', e)
            setErro('O PayPal não conseguiu concluir. Tente de novo ou use outro cartão.')
          },
        })
        await botoes.render(caixa.current)
        if (!cancelado) setCarregando(false)
      } catch (e) {
        if (!cancelado) {
          setErro(e.message || 'Não foi possível abrir o PayPal.')
          setCarregando(false)
        }
      }
    })()
    return () => {
      cancelado = true
      try {
        if (botoes) botoes.close()
      } catch {
        /* já fechado */
      }
    }
  }, [clientId])

  return (
    <div>
      {carregando && (
        <p className="flex items-center gap-2 py-6 text-sm text-ink-700">
          <Loader2 className="h-4 w-4 animate-spin" /> Carregando PayPal…
        </p>
      )}
      {erro && <p className="mb-3 rounded-xl bg-white px-4 py-3 text-sm text-terracotta-600">{erro}</p>}
      <div ref={caixa} />
    </div>
  )
}

/* ---------- Pix aguardando pagamento ---------- */

function AguardandoPix({ pagamento, onAprovado }) {
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    const inicio = Date.now()
    const t = setInterval(async () => {
      if (Date.now() - inicio > 31 * 60 * 1000) return clearInterval(t)
      try {
        const r = await statusMercadoPago(pagamento.pagamentoId)
        if (r.status === 'approved') {
          clearInterval(t)
          onAprovado()
        }
      } catch {
        /* tenta de novo no próximo ciclo */
      }
    }, 5000)
    return () => clearInterval(t)
  }, [pagamento.pagamentoId, onAprovado])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(pagamento.pix.qrCode)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      /* navegador sem permissão de copiar: o código está visível para copiar à mão */
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="font-heading text-2xl font-semibold text-ink-950">Pague com Pix</h2>
      <p className="text-sm text-ink-700">
        Abra o app do seu banco, escolha <strong>Pix → Ler QR code</strong> ou <strong>Pix Copia e Cola</strong>. O
        código vale por 30 minutos.
      </p>
      {pagamento.pix.qrCodeBase64 && (
        <img
          src={`data:image/png;base64,${pagamento.pix.qrCodeBase64}`}
          alt="QR code do Pix"
          className="h-56 w-56 rounded-xl border border-ink-100 bg-white p-2"
        />
      )}
      <textarea
        readOnly
        value={pagamento.pix.qrCode}
        rows={3}
        className={`${inputClass} resize-none font-mono text-xs`}
        onFocus={(e) => e.target.select()}
      />
      <button
        type="button"
        onClick={copiar}
        className="inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-600"
      >
        <Copy className="h-4 w-4" /> {copiado ? 'Código copiado!' : 'Copiar código Pix'}
      </button>
      <p className="flex items-center gap-2 text-xs text-ink-700/80">
        <Loader2 className="h-3.5 w-3.5 animate-spin" /> Esperando a confirmação do pagamento… esta tela atualiza sozinha.
      </p>
      <p className="text-xs text-ink-700/70">Código da reserva: {pagamento.reservaId}</p>
    </div>
  )
}

/* ---------- Resultado ---------- */

function Resultado({ tipo, reservaId, mensagem, itens, cliente, onTentarDeNovo }) {
  const ok = tipo === 'aprovado'
  const analise = tipo === 'analise'
  const Icone = ok ? CheckCircle2 : analise ? Clock : XCircle
  const wa = waLink(
    `${mensagemReserva(itens, cliente.nome)}\n\n${ok ? 'Pagamento aprovado pelo site' : 'Pagamento em análise'}. Código da reserva: ${reservaId}`
  )
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <Icone className={`h-16 w-16 ${ok ? 'text-emerald-600' : analise ? 'text-amber-500' : 'text-terracotta-500'}`} />
      <h2 className="font-heading text-2xl font-semibold text-ink-950">
        {ok ? 'Pagamento aprovado!' : analise ? 'Pagamento em análise' : 'Pagamento não aprovado'}
      </h2>
      <p className="max-w-md text-sm text-ink-700">
        {ok
          ? `Sua reserva foi registrada. Enviamos a confirmação para ${cliente.email}. Nossa equipe vai confirmar os detalhes pelo WhatsApp.`
          : analise
            ? 'O banco está analisando o pagamento. Avisaremos pelo WhatsApp assim que for aprovado.'
            : mensagem || 'O pagamento foi recusado. Você pode tentar outro cartão ou forma de pagamento.'}
      </p>
      {reservaId && (ok || analise) && (
        <>
          <p className="rounded-full bg-ink-50 px-4 py-2 text-sm font-semibold text-ink-900">Código da reserva: {reservaId}</p>
          <p className="max-w-md text-xs text-ink-700/70">
            Guarde este código. Você pode consultar a reserva quando quiser em “Minha reserva”, no rodapé do site, com o código e o seu e-mail.
          </p>
        </>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        {(ok || analise) && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Enviar comprovante no WhatsApp
          </a>
        )}
        {reservaId && (ok || analise) && (
          <button
            type="button"
            onClick={() => abrirMinhaReserva(reservaId)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-600"
          >
            <Search className="h-4 w-4" /> Ver minha reserva
          </button>
        )}
        {!ok && !analise && (
          <button
            type="button"
            onClick={onTentarDeNovo}
            className="rounded-full bg-terracotta-500 px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-600"
          >
            Tentar de novo
          </button>
        )}
        <button
          type="button"
          onClick={fecharCheckout}
          className="rounded-full border-2 border-ink-800 px-6 py-3 text-sm font-semibold text-ink-800 hover:bg-ink-800 hover:text-white"
        >
          Voltar ao site
        </button>
      </div>
    </div>
  )
}

/* ---------- Tela de pagamento ---------- */

function brasileiroPorPadrao() {
  const idioma = (navigator.languages && navigator.languages[0]) || navigator.language || ''
  return /^pt(-BR)?$/i.test(idioma) || /BR$/i.test(idioma)
}

function ConteudoCheckout({ itens, origem }) {
  const [config, setConfig] = useState(null)
  const [cliente, setCliente] = useState({ nome: itens[itens.length - 1]?.responsavel || '', email: '', whatsapp: '' })
  const [pais, setPais] = useState(brasileiroPorPadrao() ? 'BR' : 'EX')
  const [etapa, setEtapa] = useState('dados') // dados | pagar | pix | resultado
  const [cotacao, setCotacao] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [pagamento, setPagamento] = useState(null)
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    buscarConfig()
      .then(setConfig)
      .catch(() => setConfig({ mercadoPago: null, paypal: null }))
  }, [])

  const mpAtivo = Boolean(config?.mercadoPago)
  const ppAtivo = Boolean(config?.paypal)
  const meio = pais === 'BR' ? (mpAtivo ? 'mp' : null) : ppAtivo ? 'paypal' : null

  const concluir = (tipo, reservaId, mensagem) => {
    setResultado({ tipo, reservaId, mensagem })
    setEtapa('resultado')
    if ((tipo === 'aprovado' || tipo === 'analise') && reservaId) {
      guardarReservaNoAparelho(reservaId, cliente.email, itens.map((i) => i.nome).join(' + '))
    }
    if ((tipo === 'aprovado' || tipo === 'analise') && origem === 'carrinho') esvaziarCarrinho()
  }

  const continuar = async (e) => {
    e.preventDefault()
    setErro('')
    setOcupado(true)
    try {
      setCotacao(await cotar(itens, pais === 'BR' ? 'BRL' : 'USD'))
      setEtapa('pagar')
    } catch (err) {
      setErro(err.message)
    } finally {
      setOcupado(false)
    }
  }

  const pagarMP = async (formData) => {
    try {
      const r = await pagarMercadoPago(itens, cliente, formData)
      if (r.status === 'approved') concluir('aprovado', r.reservaId)
      else if (r.pix) {
        setPagamento(r)
        setEtapa('pix')
      } else if (r.status === 'in_process' || r.status === 'pending') concluir('analise', r.reservaId)
      else concluir('recusado', r.reservaId)
    } catch (err) {
      concluir('recusado', null, err.message)
    }
  }

  const reservaPaypal = useRef(null)
  const criarPaypal = async () => {
    const r = await criarPedidoPaypal(itens, cliente)
    reservaPaypal.current = r.reservaId
    return r.orderID
  }
  const capturarPaypal = async (orderID) => {
    try {
      const r = await capturarPedidoPaypal(orderID)
      concluir(r.status === 'approved' ? 'aprovado' : 'analise', r.reservaId || reservaPaypal.current)
    } catch (err) {
      concluir('recusado', reservaPaypal.current, err.message)
    }
  }

  const whatsappReserva = waLink(mensagemReserva(itens, cliente.nome || itens[0]?.responsavel || ''))

  if (etapa === 'resultado') {
    return (
      <Resultado
        {...resultado}
        itens={itens}
        cliente={cliente}
        onTentarDeNovo={() => {
          setResultado(null)
          setEtapa('pagar')
        }}
      />
    )
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
      <div className="order-2 flex flex-col gap-6 lg:order-1">
        {etapa === 'pix' && pagamento ? (
          <AguardandoPix pagamento={pagamento} onAprovado={() => concluir('aprovado', pagamento.reservaId)} />
        ) : etapa === 'dados' ? (
          <form onSubmit={continuar} className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl font-semibold text-ink-950">Seus dados</h2>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink-800">Nome do responsável pela reserva</span>
              <input
                required
                minLength={3}
                maxLength={120}
                autoComplete="name"
                value={cliente.nome}
                onChange={(e) => setCliente({ ...cliente, nome: e.target.value })}
                className={inputClass}
              />
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-ink-800">E-mail</span>
                <input
                  required
                  type="email"
                  maxLength={160}
                  autoComplete="email"
                  value={cliente.email}
                  onChange={(e) => setCliente({ ...cliente, email: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-ink-800">WhatsApp</span>
                <input
                  required
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  placeholder="+55 11 99999-9999"
                  value={cliente.whatsapp}
                  onChange={(e) => setCliente({ ...cliente, whatsapp: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold text-ink-800">Como você quer pagar?</legend>
              {[
                {
                  v: 'BR',
                  t: 'Moro no Brasil — Pix ou cartão em reais',
                  d: 'Pagamento pelo Mercado Pago, sem sair do site. Parcelamento no cartão.',
                  ativo: mpAtivo,
                },
                {
                  v: 'EX',
                  t: 'Moro em outro país — PayPal ou cartão internacional',
                  d: 'Pagamento em dólares (US$) pelo PayPal.',
                  ativo: ppAtivo,
                },
              ].map((o) => (
                <label
                  key={o.v}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white px-4 py-3 transition ${
                    pais === o.v ? 'border-terracotta-500' : 'border-ink-100 hover:border-ink-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="pais"
                    value={o.v}
                    checked={pais === o.v}
                    onChange={() => setPais(o.v)}
                    className="mt-1 h-4 w-4 accent-terracotta-500"
                  />
                  <span className="text-sm">
                    <span className="font-semibold text-ink-950">{o.t}</span>
                    <span className="block text-xs text-ink-700/80">
                      {config && !o.ativo ? 'Em breve. Por enquanto, reserve pelo WhatsApp.' : o.d}
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>

            {erro && <p className="rounded-xl bg-ink-50 px-4 py-3 text-sm text-terracotta-600">{erro}</p>}

            <button
              type="submit"
              disabled={!config || !meio || ocupado}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta-500/25 transition hover:bg-terracotta-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {ocupado ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Continuar para o pagamento
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-semibold text-ink-950">Pagamento</h2>
              <button type="button" onClick={() => setEtapa('dados')} className="text-sm font-semibold text-ink-700 underline">
                Alterar dados
              </button>
            </div>
            {meio === 'mp' && cotacao && (
              <BrickMercadoPago
                publicKey={config.mercadoPago.publicKey}
                total={cotacao.total}
                email={cliente.email}
                onPagar={pagarMP}
              />
            )}
            {meio === 'paypal' && cotacao && (
              <BotoesPaypal clientId={config.paypal.clientId} criar={criarPaypal} capturar={capturarPaypal} />
            )}
            <p className="flex items-center gap-2 text-xs text-ink-700/70">
              <Lock className="h-3.5 w-3.5" /> Os dados do cartão vão direto para o {meio === 'mp' ? 'Mercado Pago' : 'PayPal'}; a
              Travel Santur não vê nem guarda esses dados.
            </p>
          </div>
        )}

        <a
          href={whatsappReserva}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-ink-700 underline"
        >
          <MessageCircle className="h-4 w-4" /> Prefere reservar pelo WhatsApp?
        </a>
      </div>

      <div className="order-1 lg:order-2 lg:self-start">
        <Resumo itens={itens} cotacao={cotacao} />
      </div>
    </div>
  )
}

export default function Checkout() {
  const { checkout } = useReserva()

  useEffect(() => {
    if (!checkout) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = anterior
    }
  }, [checkout])

  if (!checkout) return null

  return (
    <div className="fixed inset-0 z-[75] overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label="Pagamento">
      <div className="sticky top-0 z-10 border-b border-ink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={fecharCheckout}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar
          </button>
          <span className="flex items-center gap-2 font-heading text-base font-semibold text-ink-950">
            <Lock className="h-4 w-4 text-emerald-600" /> Pagamento seguro
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <ConteudoCheckout key={checkout.itens.map((i) => i.uid || i.produtoId).join('|')} {...checkout} />
      </div>
    </div>
  )
}
