import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const header = document.querySelector('.site-header')
      const offset = (header instanceof HTMLElement ? header.offsetHeight : 72) + 28
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

      if (atBottom) {
        setActive(ids[ids.length - 1] ?? '')
        return
      }

      let current = ''
      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= offset) current = id
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
