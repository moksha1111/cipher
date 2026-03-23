import { useEffect, useState } from 'react'

export default function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('cipher-theme')
    if (saved !== null) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('cipher-theme', isDark ? 'dark' : 'light')
  }, [isDark])
  return { isDark, toggle: () => setIsDark(p => !p) }
}
