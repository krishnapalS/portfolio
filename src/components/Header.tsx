import { useEffect, useId, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { CloseIcon, MenuIcon } from './Icons'
import { ThemeToggle } from './ThemeToggle'

const sectionIds = profile.nav.map((item) => item.id)

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const menuId = useId()

  useEffect(() => {
    const media = window.matchMedia('(min-width: 760px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      const header = document.querySelector('.site-header')
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        setOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <>
      {open ? (
        <button
          className="nav-scrim"
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              KD
            </span>
            <span className="brand-name">{profile.shortName}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {profile.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              {open ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="nav-mobile" id={menuId}>
            <nav aria-label="Mobile">
              {profile.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={active === item.id ? 'is-active' : undefined}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    const id = item.id
                    document.body.style.overflow = ''
                    setOpen(false)
                    window.requestAnimationFrame(() => {
                      const target = document.getElementById(id)
                      if (!target) return
                      const header = document.querySelector('.site-header')
                      const offset = header instanceof HTMLElement ? header.offsetHeight + 12 : 84
                      const top = target.getBoundingClientRect().top + window.scrollY - offset
                      window.scrollTo({ top, behavior: 'auto' })
                      history.replaceState(null, '', `#${id}`)
                    })
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>
    </>
  )
}
