import { useSyncExternalStore } from 'react'

/*
 * Estado global simples (sem biblioteca): produto aberto na página de detalhes
 * e carrinho de reservas (guardado no localStorage do navegador).
 */

const CHAVE_CARRINHO = 'travelsantur:carrinho'

function lerCarrinho() {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

let estado = { produto: null, carrinho: lerCarrinho(), carrinhoAberto: false, checkout: null }
const ouvintes = new Set()

function set(parcial) {
  estado = { ...estado, ...parcial }
  if ('carrinho' in parcial) {
    try {
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(estado.carrinho))
    } catch {
      /* navegador sem localStorage: o carrinho vale só nesta visita */
    }
  }
  ouvintes.forEach((fn) => fn())
}

function assinar(fn) {
  ouvintes.add(fn)
  return () => ouvintes.delete(fn)
}

export function useReserva() {
  return useSyncExternalStore(assinar, () => estado)
}

/* ---------- Página do produto (com suporte ao botão Voltar do navegador) ---------- */

export function abrirProduto(produto) {
  set({ produto, carrinhoAberto: false })
  history.pushState({ produto: produto.id }, '', `#produto-${produto.id}`)
}

export function fecharProduto() {
  if (history.state && history.state.produto) history.back()
  else set({ produto: null })
}

/* ---------- Pagamento (checkout) ---------- */

/** itens: reservas no formato do formulário/carrinho. origem: 'produto' | 'carrinho'. */
export function abrirCheckout(itens, origem) {
  set({ checkout: { itens, origem }, carrinhoAberto: false })
  history.pushState({ checkout: true, produto: estado.produto && estado.produto.id }, '', '#pagamento')
}

export function fecharCheckout() {
  if (history.state && history.state.checkout) history.back()
  else set({ checkout: null })
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', (e) => {
    const st = e.state || {}
    if (!st.checkout && estado.checkout) set({ checkout: null })
    if (!st.produto && estado.produto) set({ produto: null })
  })
}

/* ---------- Carrinho ---------- */

export function adicionarAoCarrinho(item) {
  set({ carrinho: [...estado.carrinho, { ...item, uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` }] })
}

export function removerDoCarrinho(uid) {
  set({ carrinho: estado.carrinho.filter((i) => i.uid !== uid) })
}

export function esvaziarCarrinho() {
  set({ carrinho: [] })
}

export function abrirCarrinho(aberto = true) {
  set({ carrinhoAberto: aberto })
}
