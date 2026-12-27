import { useEffect } from 'react'
import { scrollToId } from '../lib/scrollToId'

export function useHashScroll() {
  useEffect(() => {
    const jump = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ''))
      if (!id) return
      scrollToId(id, 'instant')
    }

    jump()
    window.addEventListener('hashchange', jump)
    return () => window.removeEventListener('hashchange', jump)
  }, [])
}
