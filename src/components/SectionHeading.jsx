export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'
  return (
    <div className={`mx-auto flex max-w-2xl flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? 'text-rose-300' : 'text-terracotta-500'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance text-3xl font-semibold sm:text-4xl md:text-[2.75rem] ${
          light ? 'text-white' : 'text-ink-950'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-balance text-base sm:text-lg ${light ? 'text-ink-100/80' : 'text-ink-700/80'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
