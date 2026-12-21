import { useEffect, useState } from 'react'
import { ShoppingCart, Trash2, X, Send, Lock } from 'lucide-react'
import ImagemDestino from '../componentes/layout/ImagemDestino'
import { usePagamentoAtivo } from '../js/hooks/usePagamentoAtivo'
import { useReserva, abrirCarrinho, removerDoCarrinho, esvaziarCarrinho, abrirCheckout } from '../js/hooks/useReserva'
import { formatarValor, mensagemReserva, somarPorMoeda, valoresDoItem } from '../js/produto'
import { waLink, TAXA_FORA_CENTRO } from '../js/site'

function dataBR(iso) {
  const [a, m, d] = String(iso || '').split('-')
  return a && m && d ? `${d}/${m}/${a}` : iso
}

function pessoas(i) {
  return [
    `${i.adultos} adulto${i.adultos === 1 ? '' : 's'}`,
    i.criancas ? `${i.criancas} criança${i.criancas === 1 ? '' : 's'}` : '',
    i.bebes ? `${i.bebes} bebê${i.bebes === 1 ? '' : 's'}` : '',
  ]
    .filter(Boolean)
    .join(', ')
}

export default function Carrinho() {
  const { carrinho, carrinhoAberto, produto, checkout } = useReserva()
  const [responsavel, setResponsavel] = useState('')

  useEffect(() => {
    if (carrinhoAberto && !responsavel && carrinho.length) setResponsavel(carrinho[carrinho.length - 1].responsavel || '')
  }, [carrinhoAberto, carrinho, responsavel])

  useEffect(() => {
    if (!carrinhoAberto) return
    const esc = (e) => e.key === 'Escape' && abrirCarrinho(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [carrinhoAberto])

  const soma = somarPorMoeda(carrinho.flatMap(valoresDoItem))
  // Só dá para pagar no site se todas as reservas têm preço completo na planilha.
  const pagamentoAtivo = usePagamentoAtivo()
  const podePagar = pagamentoAtivo && carrinho.length > 0 && carrinho.every((i) => i.total != null && !i.incompleto && i.produtoId)
  const aConfirmar = carrinho.some((i) => i.incompleto || i.total == null)

  const finalizar = (e) => {
    e.preventDefault()
    window.open(waLink(mensagemReserva(carrinho, responsavel.trim())), '_blank', 'noopener,noreferrer')
    esvaziarCarrinho()
    abrirCarrinho(false)
  }

  return (
    <>
      {carrinho.length > 0 && !carrinhoAberto && !checkout && (
        <button
          type="button"
          onClick={() => abrirCarrinho()}
          aria-label={`Carrinho com ${carrinho.length} reserva(s)`}
          className={`fixed right-5 z-[70] flex items-center gap-2 rounded-full bg-ink-900 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 sm:right-7 ${produto ? 'bottom-5 sm:bottom-7' : 'bottom-24 sm:bottom-28'}`}
        >
          <ShoppingCart className="h-5 w-5" />
          Carrinho
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-terracotta-500 px-1.5 text-xs">
            {carrinho.length}
          </span>
        </button>
      )}

      {carrinhoAberto && (
        <div className="fixed inset-0 z-[80] flex justify-end bg-black/40" onClick={() => abrirCarrinho(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrinho de reservas"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
              <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-ink-950">
                <ShoppingCart className="h-5 w-5" /> Suas reservas
              </h2>
              <button type="button" onClick={() => abrirCarrinho(false)} aria-label="Fechar carrinho" className="rounded-full p-2 hover:bg-ink-50">
                <X className="h-5 w-5" />
              </button>
            </div>

            {carrinho.length === 0 ? (
              <p className="p-6 text-sm text-ink-700">Seu carrinho está vazio.</p>
            ) : (
              <form onSubmit={finalizar} className="flex min-h-0 flex-1 flex-col">
                <ul className="flex-1 divide-y divide-ink-100 overflow-y-auto px-5">
                  {carrinho.map((i) => (
                    <li key={i.uid} className="flex gap-3 py-4">
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-ink-50">
                        <ImagemDestino src={i.imagem} label={i.nome} />
                      </div>
                      <div className="min-w-0 flex-1 text-sm">
                        <p className="font-semibold text-ink-950">{i.nome}</p>
                        <p className="text-ink-700/80">
                          {dataBR(i.data)} · {pessoas(i)}
                        </p>
                        {(i.hotel || i.endereco) && (
                          <p className="truncate text-xs text-ink-700/70">
                            Hotel: {[i.hotel, i.endereco].filter(Boolean).join(' — ')}
                          </p>
                        )}
                        {i.foraCentro && (
                          <p className="text-xs text-ink-700/70">
                            Palermo / fora do centro: + {formatarValor(i.taxa, TAXA_FORA_CENTRO.moeda)}
                          </p>
                        )}
                        {somarPorMoeda(valoresDoItem(i)) && (
                          <p className="mt-1 font-bold text-terracotta-500">
                            {somarPorMoeda(valoresDoItem(i))}
                            {(i.incompleto || i.total == null) && <span className="font-normal text-ink-700/70"> + a confirmar</span>}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removerDoCarrinho(i.uid)}
                        aria-label={`Remover ${i.nome}`}
                        className="self-start rounded-full p-2 text-ink-700 hover:bg-ink-50 hover:text-terracotta-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-4 border-t border-ink-100 p-5">
                  {soma && (
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold text-ink-800">Total estimado</span>
                      <span className="text-right">
                        <span className="text-xl font-bold text-terracotta-500">{soma}</span>
                        {aConfirmar && <span className="block text-xs text-ink-700/70">+ valores a confirmar</span>}
                        <span className="block text-xs text-ink-700/70">+ IVA 21% no pagamento online</span>
                      </span>
                    </div>
                  )}
                  <label className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-ink-800">Nome do responsável pela reserva</span>
                    <input
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={responsavel}
                      onChange={(e) => setResponsavel(e.target.value)}
                      className="w-full rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-950 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    />
                  </label>
                  {podePagar && (
                    <button
                      type="button"
                      onClick={() =>
                        abrirCheckout(
                          carrinho.map((i) => ({ ...i, responsavel: responsavel.trim() || i.responsavel })),
                          'carrinho'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta-500/25 transition hover:bg-terracotta-600"
                    >
                      <Lock className="h-4 w-4" /> Pagar agora
                    </button>
                  )}
                  <button
                    type="submit"
                    className={
                      podePagar
                        ? 'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink-800 px-6 py-3 text-sm font-semibold text-ink-800 transition hover:bg-ink-800 hover:text-white'
                        : 'inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta-500/25 transition hover:bg-terracotta-600'
                    }
                  >
                    <Send className="h-4 w-4" /> Enviar reserva pelo WhatsApp
                  </button>
                  <button type="button" onClick={esvaziarCarrinho} className="text-xs font-semibold text-ink-700 underline">
                    Esvaziar carrinho
                  </button>
                </div>
              </form>
            )}
          </aside>
        </div>
      )}
    </>
  )
}
