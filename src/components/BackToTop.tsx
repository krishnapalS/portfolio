import { useEffect, useState } from 'react'
import { ArrowUpIcon } from './Icons'

function scrollThreshold() {
  return Math.min(400, window.innerHeight)
}

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setVisible(window.scrollY >= scrollThreshold())
      setMenuOpen(document.querySelector('.nav-mobile') !== null)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    const observer = new MutationObserver(update)
    observer.observe(document.body, { childList: true, subtree: true })

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const shown = visible && !menuOpen

  return (
    <button
      className={shown ? 'back-to-top is-visible' : 'back-to-top'}
      type="button"
      aria-label="Back to top"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      onClick={() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
        document.getElementById('main')?.focus({ preventScroll: true })
      }}
    >
      <ArrowUpIcon className="icon" />
    </button>
  )
}
