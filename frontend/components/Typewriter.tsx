'use client'

import { useEffect, useState } from 'react'

type Props = {
  text: string
  /** мс на один символ */
  speed?: number
  /** задержка перед началом, мс */
  delay?: number
}

/**
 * Текст «печатается» по буквам. Ненапечатанная часть уже стоит на своём месте,
 * но прозрачная, поэтому вёрстка не прыгает. Поисковики и скринридеры видят
 * весь текст сразу; без JS и при reduced motion текст показывается целиком.
 */
export default function Typewriter({ text, speed = 45, delay = 300 }: Props) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(text.length)
      setDone(true)
      return
    }
    let i = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      i += 1
      setCount(i)
      if (i < text.length) {
        // небольшая пауза после запятой, как при живом наборе
        timer = setTimeout(tick, text[i - 1] === ',' ? speed * 6 : speed)
      } else {
        timer = setTimeout(() => setDone(true), 2400)
      }
    }
    timer = setTimeout(tick, delay)
    return () => clearTimeout(timer)
  }, [text, speed, delay])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span
          className={`tw-caret ${done ? 'tw-caret-done' : ''}`}
        />
        <span className="tw-rest">{text.slice(count)}</span>
      </span>
    </>
  )
}
