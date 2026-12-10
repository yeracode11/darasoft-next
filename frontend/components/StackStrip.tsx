import { stack } from '@/lib/content'

export default function StackStrip() {
  const items = [...stack, ...stack]
  return (
    <div className="overflow-hidden border-y border-line" aria-label="Технологии, с которыми мы работаем">
      <ul className="sr-only">
        {stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div
        className="marquee-track flex w-max animate-marquee gap-10 py-[22px] font-mono text-sm text-ink-3 hover:[animation-play-state:paused]"
        aria-hidden="true"
      >
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {s}
            <span className="h-1 w-1 rounded-full bg-teal" />
          </span>
        ))}
      </div>
    </div>
  )
}
