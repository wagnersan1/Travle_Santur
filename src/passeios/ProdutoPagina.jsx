import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, MapPin, Minus, Plus, Play, PlayCircle, ShoppingCart, CalendarCheck, CheckCircle2 } from 'lucide-react'
import ImagemDestino from '../componentes/layout/ImagemDestino'
import { usePagamentoAtivo } from '../js/hooks/usePagamentoAtivo'
import { useReserva, fecharProduto, adicionarAoCarrinho, abrirCarrinho, abrirCheckout } from '../js/hooks/useReserva'
import {
  limparTexto,
  temTransporte,
  precosPorIdade,
  calcularTotal,
  formatarValor,
  mensagemReserva,
  idYoutube,
  somarPorMoeda,
} from '../js/produto'
import { waLink, TAXA_FORA_CENTRO } from '../js/site'

const inputClass =
  'w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'

function hoje() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function Contador({ label, detalhe, valor, min = 0, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-ink-900">{label}</p>
        {detalhe && <p className="text-xs text-ink-700/70">{detalhe}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, valor - 1))}
          disabled={valor <= min}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-800 text-ink-800 transition hover:bg-ink-800 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink-800"
          aria-label={`Diminuir ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-6 text-center text-base font-bold text-ink-950" aria-live="polite">
          {valor}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(50, valor + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-800 text-ink-800 transition hover:bg-ink-800 hover:text-white"
          aria-label={`Aumentar ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/**
 * Vídeo dentro da página: mostra a miniatura e só carrega o player do YouTube
 * (versão sem cookies) quando o cliente clica — a página continua leve.
 */
function Video({ url, titulo }) {
  const [tocando, setTocando] = useState(false)
  const caixa = useRef(null)

  // Ao dar play o vídeo cresce (ocupa a largura toda) e a tela centraliza nele.
  useEffect(() => {
    if (tocando) caixa.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [tocando])
  const id = idYoutube(url)

  if (!id) {
    // Vídeo de outro site: não dá para embutir com segurança, abre em nova aba.
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 self-start rounded-full border border-ink-100 px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50"
      >
        <PlayCircle className="h-4 w-4 text-terracotta-500" /> Ver vídeo
      </a>
    )
  }

  return (
    <div
      ref={caixa}
      className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-ink-950 transition-shadow duration-300 ${
        tocando ? 'shadow-2xl shadow-ink-950/30 sm:col-span-2' : ''
      }`}
    >
      {tocando ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setTocando(true)}
          aria-label={`Assistir: ${titulo}`}
          className="group absolute inset-0 h-full w-full"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-500 text-white shadow-xl transition group-hover:scale-110">
              <Play className="ml-1 h-7 w-7" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}

function FormularioReserva({ produto }) {
  const transporte = temTransporte(produto)
  const idades = precosPorIdade(produto)
  const moeda = produto.preco?.moeda || 'BRL'
  const [form, setForm] = useState({
    data: '',
    adultos: 1,
    criancas: 0,
    bebes: 0,
    hotel: '',
    endereco: '',
    foraCentro: false,
    responsavel: '',
  })
  const [adicionado, setAdicionado] = useState(false)
  const set = (campo) => (v) => {
    setAdicionado(false)
    const valor = v && v.target ? (v.target.type === 'checkbox' ? v.target.checked : v.target.value) : v
    setForm((f) => ({ ...f, [campo]: valor }))
  }
  const { total, incompleto, taxa } = calcularTotal(produto, form)
  const passageirosTaxa = form.adultos + form.criancas
  const pagamentoAtivo = usePagamentoAtivo()
  const podePagar = pagamentoAtivo && total != null && !incompleto

  const item = () => ({
    produtoId: produto.id,
    nome: produto.nome,
    imagem: produto.imagem,
    data: form.data,
    adultos: form.adultos,
    criancas: form.criancas,
    bebes: form.bebes,
    hotel: form.hotel.trim(),
    endereco: form.endereco.trim(),
    foraCentro: transporte && form.foraCentro,
    taxa,
    responsavel: form.responsavel.trim(),
    total,
    incompleto,
    moeda,
  })

  const enviar = (e) => {
    e.preventDefault()
    const acao = e.nativeEvent.submitter?.value
    if (acao === 'carrinho') {
      adicionarAoCarrinho(item())
      setAdicionado(true)
      return
    }
    // Serviço com preço na planilha: paga no site. Sem preço: reserva pelo WhatsApp.
    if (podePagar) return abrirCheckout([item()], 'produto')
    const msg = mensagemReserva([item()], form.responsavel.trim())
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
  }

  const precoTxt = (v) => (v == null ? '' : v === 0 ? 'grátis' : formatarValor(v, moeda))

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4 rounded-3xl border border-ink-100 bg-ink-50 p-5 sm:p-7">
      <h2 className="font-heading text-2xl font-semibold text-ink-950">Reservar</h2>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-ink-800">Data do passeio / evento</span>
        <input type="date" required min={hoje()} value={form.data} onChange={set('data')} className={inputClass} />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-ink-800">Quantidade de pessoas</span>
        <Contador
          label="Adultos"
          detalhe={precoTxt(produto.preco?.valor)}
          valor={form.adultos}
          min={1}
          onChange={set('adultos')}
        />
        <Contador
          label="Crianças"
          detalhe={[idades.idadeCrianca, precoTxt(idades.crianca)].filter(Boolean).join(' · ')}
          valor={form.criancas}
          onChange={set('criancas')}
        />
        <Contador
          label="Bebês"
          detalhe={[idades.idadeBebe || '0 a 3 anos', precoTxt(idades.bebe)].filter(Boolean).join(' · ')}
          valor={form.bebes}
          onChange={set('bebes')}
        />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-ink-800">
          {transporte ? 'Hospedagem (para a busca no hotel)' : 'Hospedagem (opcional)'}
        </span>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-ink-700">Nome do hotel</span>
          <input
            required={transporte}
            maxLength={120}
            placeholder="Ex.: Hotel Panamericano"
            value={form.hotel}
            onChange={set('hotel')}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-ink-700">Endereço do hotel</span>
          <input
            required={transporte}
            maxLength={200}
            autoComplete="street-address"
            placeholder="Ex.: Av. 9 de Julio 1025, Buenos Aires"
            value={form.endereco}
            onChange={set('endereco')}
            className={inputClass}
          />
        </label>

        {transporte && (
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition ${
              form.foraCentro ? 'border-terracotta-500 bg-white' : 'border-ink-100 bg-white hover:border-ink-600'
            }`}
          >
            <input
              type="checkbox"
              checked={form.foraCentro}
              onChange={set('foraCentro')}
              className="mt-0.5 h-5 w-5 shrink-0 accent-terracotta-500"
            />
            <span className="text-sm text-ink-900">
              <span className="font-semibold">Estou hospedado em Palermo ou fora do centro</span>
              <span className="block text-xs text-ink-700/80">
                Taxa de transporte de {formatarValor(TAXA_FORA_CENTRO.valor, TAXA_FORA_CENTRO.moeda)} por passageiro
                {form.foraCentro && passageirosTaxa > 0 && (
                  <>
                    {' '}
                    · {passageirosTaxa} × {formatarValor(TAXA_FORA_CENTRO.valor, TAXA_FORA_CENTRO.moeda)} ={' '}
                    <strong>{formatarValor(taxa, TAXA_FORA_CENTRO.moeda)}</strong>
                  </>
                )}
              </span>
            </span>
          </label>
        )}
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-ink-800">Nome do responsável pela reserva</span>
        <input
          required
          maxLength={120}
          autoComplete="name"
          placeholder="Nome completo"
          value={form.responsavel}
          onChange={set('responsavel')}
          className={inputClass}
        />
      </label>

      {(total != null || taxa > 0) && (
        <div className="flex flex-col gap-1.5 border-t border-ink-100 pt-4">
          {taxa > 0 && total != null && (
            <>
              <div className="flex justify-between text-sm text-ink-700">
                <span>Serviço</span>
                <span>{formatarValor(total, moeda)}</span>
              </div>
              <div className="flex justify-between text-sm text-ink-700">
                <span>Transporte Palermo / fora do centro</span>
                <span>{formatarValor(taxa, TAXA_FORA_CENTRO.moeda)}</span>
              </div>
            </>
          )}
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold text-ink-800">Total estimado</span>
            <span className="text-right">
              <span className="text-2xl font-bold text-terracotta-500">
                {somarPorMoeda([
                  { valor: total, moeda },
                  { valor: taxa, moeda: TAXA_FORA_CENTRO.moeda },
                ])}
              </span>
              {(incompleto || total == null) && <span className="block text-xs text-ink-700/70">+ valores a confirmar</span>}
              <span className="block text-xs text-ink-700/70">+ IVA 21% no pagamento online</span>
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="submit"
          value="reservar"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta-500/25 transition hover:-translate-y-0.5 hover:bg-terracotta-600"
        >
          <CalendarCheck className="h-4 w-4" /> {podePagar ? 'Reservar e pagar' : 'Reservar agora'}
        </button>
        <button
          type="submit"
          value="carrinho"
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink-800 px-6 py-3 text-sm font-semibold text-ink-800 transition hover:-translate-y-0.5 hover:bg-ink-800 hover:text-white"
        >
          <ShoppingCart className="h-4 w-4" /> Adicionar ao carrinho
        </button>
      </div>

      {adicionado && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 text-sm text-ink-900">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Adicionado ao carrinho.
          </span>
          <span className="flex gap-3">
            <button type="button" onClick={fecharProduto} className="font-semibold text-ink-800 underline">
              Continuar vendo
            </button>
            <button type="button" onClick={() => abrirCarrinho()} className="font-semibold text-terracotta-500 underline">
              Ver carrinho
            </button>
          </span>
        </div>
      )}

      <p className="text-xs text-ink-700/70">
        A reserva é confirmada pela nossa equipe no WhatsApp, conforme a disponibilidade da data.
      </p>
    </form>
  )
}

export default function ProdutoPagina() {
  const { produto } = useReserva()
  const [foto, setFoto] = useState(0)

  useEffect(() => {
    if (!produto) return
    setFoto(0)
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const esc = (e) => e.key === 'Escape' && fecharProduto()
    window.addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', esc)
    }
  }, [produto])

  const fotos = useMemo(() => (produto ? [produto.imagem, ...(produto.imagens || [])].filter(Boolean) : []), [produto])
  if (!produto) return null

  const descricao = limparTexto(produto.descricao)
  const idades = precosPorIdade(produto)
  const moeda = produto.preco?.moeda || 'BRL'

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label={produto.nome}>
      <div className="sticky top-0 z-10 border-b border-ink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={fecharProduto}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar
          </button>
          <span className="truncate font-heading text-base font-semibold text-ink-950">{produto.nome}</span>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_420px] lg:gap-12">
        <div className="flex flex-col gap-6">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-ink-50">
            <ImagemDestino key={fotos[foto] || 'sem-foto'} src={fotos[foto]} theme={produto.theme} label={produto.nome} />
            {produto.categoria && (
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-800">
                {produto.categoria}
              </span>
            )}
          </div>
          {fotos.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {fotos.map((f, i) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFoto(i)}
                  className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 ${i === foto ? 'border-terracotta-500' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  aria-label={`Foto ${i + 1}`}
                >
                  <ImagemDestino src={f} label={`${produto.nome} — foto ${i + 1}`} />
                </button>
              ))}
            </div>
          )}

          <div>
            <h1 className="font-heading text-3xl font-semibold text-ink-950 sm:text-4xl">{produto.nome}</h1>
            {produto.local && (
              <p className="mt-2 flex items-center gap-1 text-sm text-ink-700/70">
                <MapPin className="h-4 w-4" /> {produto.local}
              </p>
            )}
            {produto.preco?.valor != null && (
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-800">
                <span>
                  Adulto: <strong className="text-lg text-terracotta-500">{formatarValor(produto.preco.valor, moeda)}</strong>
                </span>
                {idades.crianca != null && (
                  <span>
                    Criança{idades.idadeCrianca && ` (${idades.idadeCrianca})`}:{' '}
                    <strong>{idades.crianca === 0 ? 'grátis' : formatarValor(idades.crianca, moeda)}</strong>
                  </span>
                )}
                {idades.bebe != null && (
                  <span>
                    Bebê{idades.idadeBebe && ` (${idades.idadeBebe})`}:{' '}
                    <strong>{idades.bebe === 0 ? 'grátis' : formatarValor(idades.bebe, moeda)}</strong>
                  </span>
                )}
              </div>
            )}
          </div>

          {produto.videos?.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-xl font-semibold text-ink-950">
                {produto.videos.length > 1 ? 'Vídeos' : 'Vídeo'}
              </h2>
              <div className={`grid grid-cols-1 gap-4 ${produto.videos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                {produto.videos.map((v, i) => (
                  <Video key={v} url={v} titulo={`${produto.nome} — vídeo ${i + 1}`} />
                ))}
              </div>
            </div>
          )}

          {descricao && (
            <div className="whitespace-pre-line text-[15px] leading-relaxed text-ink-700">{descricao}</div>
          )}
        </div>

        <div className="lg:self-start">
          <FormularioReserva key={produto.id} produto={produto} />
        </div>
      </div>
    </div>
  )
}
