import { useEffect, useState } from 'react'
import { CATEGORIAS_SECOES } from '../data/site'
import { limparTexto } from '../lib/produto'

// URL do Worker do catálogo (Cloudflare). Pode ser trocada pela variável de ambiente.
export const CATALOGO_API_URL = (
  import.meta.env.VITE_CATALOGO_API_URL ||
  'https://catalogo-travel-santur.wagnerbarrossantana.workers.dev'
).replace(/\/$/, '')

const TIMEOUT_MS = 8000

// Uma única requisição para a página inteira: todas as seções compartilham o resultado.
let promessa = null

function carregarCatalogo() {
  if (promessa) return promessa
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  promessa = fetch(`${CATALOGO_API_URL}/api/publico/destinos`, {
    signal: controller.signal,
    credentials: 'omit',
    referrerPolicy: 'strict-origin-when-cross-origin',
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((data) => {
      if (!data || !data.success || !Array.isArray(data.itens)) throw new Error('Resposta inválida')
      return data.itens.map(sanitizarDestino).filter(Boolean)
    })
    .finally(() => clearTimeout(timer))
    .catch((err) => {
      promessa = null // permite tentar de novo numa próxima montagem
      throw err
    })
  return promessa
}

/* ---------- Sanitização: só aceita dados no formato esperado ---------- */

function texto(v, max = 2000) {
  return typeof v === 'string' ? v.slice(0, max) : ''
}

// Só links https — bloqueia "javascript:", "data:" e afins vindos da planilha.
export function urlSegura(v) {
  if (typeof v !== 'string' || !v) return ''
  try {
    const u = new URL(v.trim())
    return u.protocol === 'https:' ? u.href : ''
  } catch {
    return ''
  }
}

function sanitizarDestino(d) {
  if (!d || typeof d !== 'object' || !d.id) return null
  const preco = d.preco && typeof d.preco === 'object' ? d.preco : {}
  const faixas = (Array.isArray(d.faixas_etarias) ? d.faixas_etarias : [])
    .filter((f) => f && typeof f === 'object')
    .map((f) => ({ faixa: texto(f.faixa, 60), valor: Number.isFinite(f.preco?.valor) ? f.preco.valor : null }))
  const listaUrls = (v) => (Array.isArray(v) ? v.map(urlSegura).filter(Boolean).slice(0, 12) : [])
  return {
    id: texto(d.id, 200),
    nome: texto(d.nome, 200).replace(/\s+/g, ' ').trim(),
    imagens: listaUrls(d.imagens_adicionais),
    videos: listaUrls(d.videos),
    faixas,
    marca: texto(d.marca, 100),
    descricao: texto(d.descricao),
    categoria: texto(d.categoria, 100),
    imagem: urlSegura(d.imagem),
    preco: {
      valor: Number.isFinite(preco.valor) ? preco.valor : null,
      moeda: /^[A-Z]{3}$/.test(preco.moeda) ? preco.moeda : 'BRL',
    },
    local: [d.endereco?.cidade, d.endereco?.pais].map((x) => texto(x, 100)).filter(Boolean).join(', '),
    temFaixas: faixas.length > 0,
  }
}

/* ---------- Hooks ---------- */

function semAcento(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

const TODAS_MAPEADAS = Object.values(CATEGORIAS_SECOES).flat().map(semAcento)

/**
 * secao: chave de CATEGORIAS_SECOES (ex.: 'brasil'), ou 'outros' para os itens
 * cujas categorias não pertencem a nenhuma seção, ou omitido para todos.
 * Retorna { status: 'loading' | 'ready' | 'error', itens }
 */
export function useCatalogo(secao) {
  const [state, setState] = useState({ status: 'loading', todos: [] })

  useEffect(() => {
    let ativo = true
    carregarCatalogo()
      .then((todos) => ativo && setState({ status: 'ready', todos }))
      .catch(() => ativo && setState({ status: 'error', todos: [] }))
    return () => {
      ativo = false
    }
  }, [])

  let itens = state.todos
  if (secao === 'outros') {
    itens = itens.filter((d) => !TODAS_MAPEADAS.includes(semAcento(d.categoria)))
  } else if (secao) {
    const cats = (CATEGORIAS_SECOES[secao] || []).map(semAcento)
    itens = itens.filter((d) => cats.includes(semAcento(d.categoria)))
  }
  return { status: state.status, itens }
}

export function formatarPreco(preco) {
  if (!preco || preco.valor == null) return null
  try {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: preco.moeda }).format(preco.valor)
  } catch {
    return null
  }
}

/** Converte um item do catálogo nas props do DestinationCard. */
export function destinoParaCard(d) {
  const preco = formatarPreco(d.preco)
  return {
    title: d.nome,
    description: limparTexto(d.descricao),
    image: d.imagem,
    location: d.local,
    badge: d.categoria,
    price: preco ? `${d.temFaixas ? 'A partir de ' : ''}${preco}` : '',
    produto: d,
  }
}
