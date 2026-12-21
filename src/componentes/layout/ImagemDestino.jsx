import { useState } from 'react'
import PlaceholderImage from './PlaceholderImage'
import { urlSegura } from '../../js/hooks/useCatalogo'

/** Foto do catálogo (só https). Se não houver ou falhar ao carregar, mostra o placeholder ilustrado. */
export default function ImagemDestino({ src, theme, label, className = '' }) {
  const [falhou, setFalhou] = useState(false)
  const url = urlSegura(src)
  const anim = 'h-full w-full transition-transform duration-500 group-hover:scale-[1.03]'

  if (!url || falhou) {
    return <PlaceholderImage theme={theme} label={label} className={`${anim} ${className}`} iconClassName="h-16 w-16" />
  }
  return (
    <img
      src={url}
      alt={label}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFalhou(true)}
      className={`${anim} object-cover ${className}`}
    />
  )
}
