import Reveal from './Reveal'

export default function SectionHead({
  title,
  text,
  dark = false,
}: {
  title: string
  text?: string
  dark?: boolean
}) {
  return (
    <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
      <h2 className="h2">{title}</h2>
      {text && <p className={`max-w-[400px] ${dark ? 'text-dim' : 'text-muted'}`}>{text}</p>}
    </Reveal>
  )
}
