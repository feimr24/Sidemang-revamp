import { useEffect, useRef, useState } from 'react'

type Options = {
  /** Stop observing after the first intersection. */
  once?: boolean
  rootMargin?: string
  threshold?: number
}

export function useInView<T extends Element>({ once = false, rootMargin = '0px', threshold = 0 }: Options = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Without observer support, show everything instead of hiding content forever.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold])

  return [ref, inView] as const
}
