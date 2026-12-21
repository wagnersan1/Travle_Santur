import { useEffect, useState } from 'react'
import { useCatalogo } from '../../js/hooks/useCatalogo'
import { idYoutube } from '../../js/produto'

/**
 * Fundo do topo: os vídeos do YouTube de todos os serviços da planilha, em
 * sequência e em loop, sem som e sem controles. Enquanto carrega (ou se não
 * houver vídeos) fica o fundo ilustrado que está por baixo.
 *
 * Não carrega o vídeo para quem ativou economia de dados no celular.
 */
export default function HeroVideo() {
  const { itens } = useCatalogo()
  const [pronto, setPronto] = useState(false) // pode carregar o iframe
  const [visivel, setVisivel] = useState(false) // já tocando: mostra com fade

  const ids = [...new Set(itens.flatMap((d) => (d.videos || []).map(idYoutube)).filter(Boolean))]

  useEffect(() => {
    if (navigator.connection?.saveData) return
    // Só depois que a página carregou, para não atrasar o resto do site.
    const iniciar = () => setTimeout(() => setPronto(true), 800)
    if (document.readyState === 'complete') {
      const t = iniciar()
      return () => clearTimeout(t)
    }
    let t
    const onLoad = () => (t = iniciar())
    window.addEventListener('load', onLoad, { once: true })
    return () => {
      window.removeEventListener('load', onLoad)
      clearTimeout(t)
    }
  }, [])

  if (!pronto || ids.length === 0) return null

  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    controls: '0',
    loop: '1',
    playlist: ids.join(','), // toca todos em sequência e volta ao primeiro
    playsinline: '1',
    rel: '0',
    disablekb: '1',
    iv_load_policy: '3',
    fs: '0',
  })

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[1500ms] ${visivel ? 'opacity-100' : 'opacity-0'}`}
      style={{ containerType: 'size' }}
    >
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${ids[0]}?${params}`}
        title="Vídeos dos nossos passeios"
        tabIndex={-1}
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
        // Espera o player começar antes de aparecer (esconde a tela de carregamento do YouTube).
        onLoad={() => setTimeout(() => setVisivel(true), 1800)}
        className="absolute left-1/2 top-1/2 border-0"
        style={{
          // "cover": preenche o topo inteiro mantendo 16:9; o zoom esconde as bordas/título do YouTube.
          width: 'max(100cqw, 177.78cqh)',
          height: 'max(100cqh, 56.25cqw)',
          transform: 'translate(-50%, -50%) scale(1.25)',
        }}
      />
    </div>
  )
}
