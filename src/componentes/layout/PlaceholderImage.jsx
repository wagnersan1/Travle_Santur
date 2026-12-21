import {
  Landmark,
  Sailboat,
  Music4,
  Wine,
  Palmtree,
  Waves,
  Building2,
  Ship,
  Plane,
  Castle,
  MapPin,
  Anchor,
} from 'lucide-react'

const THEMES = {
  obelisco: { gradient: 'from-ink-900 via-ink-700 to-rose-500', Icon: Landmark },
  tigre: { gradient: 'from-ink-800 via-teal-700 to-ink-900', Icon: Sailboat },
  tango: { gradient: 'from-[#3a0d10] via-[#6b1420] to-ink-950', Icon: Music4 },
  campanopolis: { gradient: 'from-ink-900 via-rose-600 to-ink-950', Icon: Castle },
  colonia: { gradient: 'from-ink-800 via-ink-600 to-rose-400', Icon: MapPin },
  montevideo: { gradient: 'from-ink-900 via-ink-700 to-ink-500', Icon: Building2 },
  vinicolas: { gradient: 'from-[#3a0d1f] via-[#6b1a3a] to-rose-500', Icon: Wine },
  rio: { gradient: 'from-ink-900 via-terracotta-500 to-rose-400', Icon: Landmark },
  buzios: { gradient: 'from-ink-800 via-sky-600 to-rose-300', Icon: Palmtree },
  maragogi: { gradient: 'from-teal-600 via-sky-500 to-ink-800', Icon: Waves },
  maceio: { gradient: 'from-teal-500 via-sky-600 to-ink-900', Icon: Waves },
  'porto-de-galinhas': { gradient: 'from-teal-600 via-teal-500 to-ink-800', Icon: Sailboat },
  'morro-sp': { gradient: 'from-emerald-600 via-teal-600 to-ink-900', Icon: Palmtree },
  balneario: { gradient: 'from-ink-800 via-sky-500 to-ink-950', Icon: Building2 },
  floripa: { gradient: 'from-sky-600 via-teal-500 to-ink-900', Icon: Waves },
  costa: { gradient: 'from-ink-900 via-ink-700 to-rose-500', Icon: Ship },
  internacional: { gradient: 'from-ink-900 via-indigo-700 to-ink-950', Icon: Plane },
  hero: { gradient: 'from-ink-950 via-ink-800 to-ink-900', Icon: Landmark },
  default: { gradient: 'from-ink-900 via-ink-700 to-ink-950', Icon: Anchor },
}

export default function PlaceholderImage({
  theme = 'default',
  label,
  className = '',
  iconClassName = 'h-16 w-16',
  watermark = false,
}) {
  const { gradient, Icon } = THEMES[theme] || THEMES.default
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="absolute inset-0 bg-ink-950/10" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-rose-300/10 blur-3xl" />
      {watermark ? (
        <Icon
          className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 text-white/10 sm:h-56 sm:w-56"
          strokeWidth={0.75}
        />
      ) : (
        <Icon className={`relative text-white/30 ${iconClassName}`} strokeWidth={1.25} />
      )}
      {label && (
        <span className="absolute bottom-3 left-4 right-4 text-left font-heading text-sm tracking-wide text-white/80 sm:text-base">
          {label}
        </span>
      )}
    </div>
  )
}
