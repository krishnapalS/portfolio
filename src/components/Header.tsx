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
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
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
                onClick={(event) => {
                  event.preventDefault()
                  setOpen(false)
                  const id = item.id
                  window.setTimeout(() => {
                    const target = document.getElementById(id)
                    if (!target) return
                    const header = document.querySelector('.site-header')
                    const offset = header instanceof HTMLElement ? header.offsetHeight + 12 : 84
                    const top = target.getBoundingClientRect().top + window.scrollY - offset
                    window.scrollTo({ top, behavior: 'auto' })
                    history.replaceState(null, '', `#${id}`)
                  }, 0)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
