import { useEffect, useRef, useState } from 'react'

type Props = {
  value: string
  onChange: (v: string) => void
  onDebounced: (v: string, controller: AbortController) => void
  delay?: number
}

export default function SearchBar({ value, onChange, onDebounced, delay = 250 }: Props) {
  const [internal, setInternal] = useState(value)
  const timer = useRef<number | null>(null)
  const currentController = useRef<AbortController | null>(null)

  useEffect(() => setInternal(value), [value])

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current)
    if (currentController.current) currentController.current.abort()

    const controller = new AbortController()
    currentController.current = controller

    timer.current = window.setTimeout(() => {
      onDebounced(internal.trim(), controller)
    }, delay)

    return () => { if (timer.current) window.clearTimeout(timer.current) }
  }, [internal, delay, onDebounced])

  return (
    <input
      className="input"
      placeholder="Search anime…"
      value={internal}
      onChange={(e) => { setInternal(e.target.value); onChange(e.target.value) }}
    />
  )
}
