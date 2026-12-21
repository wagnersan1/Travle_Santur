import { MessageCircle } from 'lucide-react'
import { waLink } from '../../js/site'

const VARIANTS = {
  primary:
    'bg-terracotta-500 text-white shadow-lg shadow-terracotta-500/25 hover:bg-terracotta-600 hover:shadow-terracotta-500/40',
  rose: 'bg-rose-500 text-ink-950 shadow-lg shadow-rose-500/25 hover:bg-rose-400',
  outline:
    'border-2 border-white/70 text-white hover:bg-white hover:text-ink-900 backdrop-blur-sm',
  outlineNavy:
    'border-2 border-ink-800 text-ink-800 hover:bg-ink-800 hover:text-white',
  ghost: 'bg-white text-ink-900 shadow-md hover:bg-ink-50',
}

const SIZES = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function WhatsAppButton({
  message,
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon = true,
  className = '',
}) {
  const isInternal = Boolean(href)

  return (
    <a
      href={href || waLink(message)}
      {...(!isInternal && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-300 hover:-translate-y-0.5 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {icon && <MessageCircle className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={2.25} />}
      {children}
    </a>
  )
}
