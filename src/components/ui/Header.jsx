import { useEffect, useRef } from 'react'
import { profile } from '../../data/content'
import { container } from './layout'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#approach', label: 'Approach' },
  { href: '#stack', label: 'Stack' },
  { href: '#work', label: 'Work' },
]

export default function Header({ theme, onToggleTheme }) {
  // Scroll progress bar: one passive listener + rAF, page height cached (no layout reads per frame)
  const bar = useRef(null)
  useEffect(() => {
    let max = 1
    let raf = 0
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }
    const paint = () => {
      raf = 0
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const ro = new ResizeObserver(() => {
      measure()
      onScroll()
    })
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-base/60 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <a href="#hero" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
            <path d="M16 4l10.4 6v12L16 28 5.6 22V10Z" fill="none" className="stroke-accent" strokeWidth="1.6" />
            <circle cx="16" cy="16" r="3" className="fill-accent" />
          </svg>
          <span className="font-display text-sm font-medium tracking-wide text-ink">{profile.name}</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink sm:inline-block"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#contact"
            className="rounded-full border border-accent/40 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-surface"
          >
            Contact
          </a>
        </nav>
      </div>
      <div
        ref={bar}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-transform duration-200 ease-out"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
