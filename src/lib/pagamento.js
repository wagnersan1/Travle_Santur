import { CATALOGO_API_URL } from '../hooks/useCatalogo'

/* Conversa com o Worker de pagamentos. O valor cobrado é sempre calculado lá. */

const BASE = `${CATALOGO_API_URL}/api/pagamento`

async function chamar(caminho, body) {
  let res
  try {
    res = await fetch(BASE + caminho, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'omit',
    })
  } catch {
    throw new Error('Sem conexão. Verifique a internet e tente de novo.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === false) throw new Error(data.message || 'Não foi possível concluir. Tente novamente.')
  return data
}

/** Só o que o servidor precisa saber de cada reserva (nada de preço). */
export function itensParaApi(itens) {
  return itens.map((i) => ({
    produtoId: i.produtoId,
    data: i.data,
    adultos: i.adultos,
    criancas: i.criancas,
    bebes: i.bebes,
    foraCentro: Boolean(i.foraCentro),
    hotel: i.hotel || '',
    endereco: i.endereco || '',
  }))
}

let configPromise = null
export function buscarConfig() {
  configPromise = configPromise || chamar('/config').catch((e) => {
    configPromise = null
    throw e
  })
  return configPromise
}

export const cotar = (itens, moeda) => chamar('/cotacao', { itens: itensParaApi(itens), moeda }).then((d) => d.cotacao)
export const pagarMercadoPago = (itens, cliente, formData) => chamar('/mp', { itens: itensParaApi(itens), cliente, formData })
export const statusMercadoPago = (id) => chamar(`/mp/status/${encodeURIComponent(id)}`)
export const criarPedidoPaypal = (itens, cliente) => chamar('/paypal/criar', { itens: itensParaApi(itens), cliente })
export const capturarPedidoPaypal = (orderID) => chamar('/paypal/capturar', { orderID })

/** Carrega um script externo uma única vez. */
const scripts = new Map()
export function carregarScript(src) {
  if (!scripts.has(src)) {
    scripts.set(
      src,
      new Promise((ok, erro) => {
        const s = document.createElement('script')
        s.src = src
        s.async = true
        s.onload = ok
        s.onerror = () => {
          scripts.delete(src)
          s.remove()
          erro(new Error('Não foi possível carregar o pagamento. Verifique a conexão.'))
        }
        document.head.appendChild(s)
      })
    )
  }
  return scripts.get(src)
}

/* ---------- Minhas reservas ---------- */

export const consultarReserva = (codigo, email) =>
  chamar('/reserva', { codigo: String(codigo).trim(), email: String(email).trim() }).then((d) => d.reserva)

const CHAVE_RESERVAS = 'travelsantur:reservas'

/** Reservas pagas neste aparelho (código + e-mail), para o cliente reencontrar depois. */
export function reservasDoAparelho() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_RESERVAS) || '[]')
    return Array.isArray(lista) ? lista.filter((r) => r && r.codigo && r.email) : []
  } catch {
    return []
  }
}

export function guardarReservaNoAparelho(codigo, email, descricao) {
  if (!codigo || !email) return
  const lista = [{ codigo, email, descricao: descricao || '', em: new Date().toISOString() }]
    .concat(reservasDoAparelho().filter((r) => r.codigo !== codigo))
    .slice(0, 20)
  try {
    localStorage.setItem(CHAVE_RESERVAS, JSON.stringify(lista))
  } catch {
    /* armazenamento cheio ou bloqueado: a consulta pelo código continua funcionando */
  }
}

/** Abre a página "Minha reserva" (opcionalmente já com um código). */
export function abrirMinhaReserva(codigo) {
  window.location.hash = codigo ? `minha-reserva/${codigo}` : 'minha-reserva'
}
