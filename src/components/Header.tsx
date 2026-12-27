import { useEffect, useId, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { scrollToId } from '../lib/scrollToId'
import { CloseIcon, MenuIcon } from './Icons'
import { ThemeToggle } from './ThemeToggle'

const sectionIds = profile.nav.map((item) => item.id)

function focusableIn(header: HTMLElement) {
  return [...header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
    (element) => element.offsetParent !== null || element === document.activeElement,
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const menuId = useId()
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 980px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const main = document.getElementById('main')
    const footer = document.querySelector('.site-footer')
    if (open) {
      main?.setAttribute('inert', '')
      footer?.setAttribute('inert', '')
    } else {
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }
    return () => {
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) {
        menuButtonRef.current?.focus({ preventScroll: true })
        restoreFocus.current = false
      }
      return
    }

    const firstLink = headerRef.current?.querySelector<HTMLElement>('.nav-mobile a')
    firstLink?.focus({ preventScroll: true })

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        restoreFocus.current = true
        setOpen(false)
        return
      }
      if (event.key !== 'Tab' || !headerRef.current) return

      const items = focusableIn(headerRef.current)
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement

      if (event.shiftKey && current === first) {
        event.preventDefault()
        last.focus({ preventScroll: true })
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus({ preventScroll: true })
      }
    }

    const onPointer = (event: PointerEvent) => {
      const header = headerRef.current
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        restoreFocus.current = true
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
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => {
            restoreFocus.current = true
            setOpen(false)
          }}
        />
      ) : null}
      <header className="site-header" ref={headerRef}>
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
                aria-current={active === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
            <a href={profile.resumeUrl} target="_blank" rel="noopener">
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => {
                restoreFocus.current = open
                setOpen((value) => !value)
              }}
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
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    const id = item.id
                    restoreFocus.current = false
                    document.body.style.overflow = ''
                    setOpen(false)
                    window.requestAnimationFrame(() => {
                      scrollToId(id, 'instant')
                      history.replaceState(null, '', `#${id}`)
                      const heading = document.getElementById(`${id}-title`)
                      heading?.setAttribute('tabindex', '-1')
                      heading?.focus({ preventScroll: true })
                    })
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener"
                onClick={() => {
                  restoreFocus.current = false
                  document.body.style.overflow = ''
                  setOpen(false)
                }}
              >
                Resume
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  )
}
