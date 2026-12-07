/* Regras do produto e da reserva, sem React — fáceis de testar. */

/** Tira as marcações do WhatsApp (*negrito*, _itálico_) e linhas "_____" da descrição. */
export function limparTexto(s) {
  return String(s || '')
    .split('\n')
    .filter((l) => !/^\s*[_\-=]{3,}\s*$/.test(l))
    .join('\n')
    .replace(/[*_]+/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** O produto tem transporte? (então pedimos o hotel/endereço para a busca). */
export function temTransporte(produto) {
  return /transporte|transfer|traslado/i.test(`${produto.nome} ${produto.descricao}`)
}

/**
 * Faixas etárias da planilha → preço de criança e de bebê.
 * Ex.: "Chicos 0-3" (até 3 anos = bebê) e "Chicos 4-12" (criança).
 */
export function precosPorIdade(produto) {
  const r = { crianca: null, bebe: null, idadeCrianca: '', idadeBebe: '' }
  for (const f of produto.faixas || []) {
    const m = /(\d+)\s*(?:-|a|–)\s*(\d+)/.exec(f.faixa || '')
    const max = m ? Number(m[2]) : null
    const tipo = max !== null && max <= 3 ? 'bebe' : 'crianca'
    r[tipo] = f.valor
    if (m) r[tipo === 'bebe' ? 'idadeBebe' : 'idadeCrianca'] = `${m[1]} a ${m[2]} anos`
  }
  return r
}

export function formatarValor(valor, moeda = 'BRL') {
  if (valor == null) return ''
  try {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor)
  } catch {
    return `${valor} ${moeda}`
  }
}

/** Total estimado. `incompleto` = há pessoas sem preço conhecido (a confirmar). */
export function calcularTotal(produto, { adultos, criancas, bebes }) {
  const p = precosPorIdade(produto)
  const adulto = produto.preco?.valor ?? null
  let total = 0
  let incompleto = false
  for (const [qtd, preco] of [
    [adultos, adulto],
    [criancas, p.crianca],
    [bebes, p.bebe],
  ]) {
    if (!qtd) continue
    if (preco == null) incompleto = true
    else total += qtd * preco
  }
  if (adulto == null) return { total: null, incompleto: true }
  return { total, incompleto }
}

function dataBR(iso) {
  const [a, m, d] = String(iso || '').split('-')
  return a && m && d ? `${d}/${m}/${a}` : iso
}

function linhasReserva(item) {
  const pessoas = [
    `${item.adultos} adulto${item.adultos === 1 ? '' : 's'}`,
    item.criancas ? `${item.criancas} criança${item.criancas === 1 ? '' : 's'}` : '',
    item.bebes ? `${item.bebes} bebê${item.bebes === 1 ? '' : 's'}` : '',
  ].filter(Boolean)
  return [
    `*${item.nome}*`,
    `Data: ${dataBR(item.data)}`,
    `Pessoas: ${pessoas.join(', ')}`,
    item.hotel && `Hospedagem / busca: ${item.hotel}`,
    item.total != null && `Valor estimado: ${formatarValor(item.total, item.moeda)}${item.incompleto ? ' + valores a confirmar' : ''}`,
  ].filter(Boolean)
}

/** Mensagem de WhatsApp para uma ou mais reservas. */
export function mensagemReserva(itens, responsavel) {
  const varias = itens.length > 1
  const blocos = itens.map((i, n) => (varias ? [`${n + 1}.`, ...linhasReserva(i)] : linhasReserva(i)).join('\n'))
  const totais = itens.filter((i) => i.total != null)
  const linhas = [
    `Olá! Gostaria de reservar ${varias ? 'os seguintes serviços' : 'o seguinte serviço'}:`,
    '',
    blocos.join('\n\n'),
    '',
    `Responsável pela reserva: ${responsavel}`,
  ]
  if (varias && totais.length) {
    const soma = totais.reduce((s, i) => s + i.total, 0)
    linhas.push(`Total estimado: ${formatarValor(soma, totais[0].moeda)}${itens.some((i) => i.incompleto || i.total == null) ? ' + valores a confirmar' : ''}`)
  }
  return linhas.join('\n')
}

/** Cards fixos do site (sem planilha) viram um produto simples, sem preço. */
export function produtoDeCard({ title, description, image, theme, location, badge }) {
  const id = String(title || 'produto')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return {
    id,
    nome: title,
    descricao: description || '',
    imagem: image || '',
    theme,
    imagens: [],
    videos: [],
    faixas: [],
    preco: { valor: null, moeda: 'BRL' },
    local: location || '',
    categoria: badge || '',
  }
}

/** ID de um vídeo do YouTube (watch?v=, youtu.be/, shorts/, embed/), ou '' se não for YouTube. */
export function idYoutube(url) {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^(www|m)\./, '')
    let id = ''
    if (host === 'youtu.be') id = u.pathname.slice(1)
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/) || [])[1] || ''
    }
    return /^[\w-]{11}$/.test(id) ? id : ''
  } catch {
    return ''
  }
}
