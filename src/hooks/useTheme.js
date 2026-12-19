import { useCallback, useEffect, useState } from 'react'

const KEY = 'theme'
const META = { night: '#0B0C10', day: '#F6F2EC' }

/** 'night' | 'day'. The initial value is set before React loads (see index.html) to avoid a flash. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'day' ? 'day' : 'night')

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[theme])
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* private mode: ignore */
    }
  }, [theme])

  const toggle = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-switching')
    setTheme((t) => (t === 'day' ? 'night' : 'day'))
    window.setTimeout(() => root.classList.remove('theme-switching'), 700)
  }, [])

  return { theme, toggle }
}
