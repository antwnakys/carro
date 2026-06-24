import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Theme = 'dark' | 'light'

interface Store {
  saved: string[]
  toggleSave: (id: string) => void
  isSaved: (id: string) => boolean
  compare: string[]
  toggleCompare: (id: string) => void
  inCompare: (id: string) => boolean
  clearCompare: () => void
  theme: Theme
  toggleTheme: () => void
}

const Ctx = createContext<Store | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(() => load('carro:saved', []))
  const [compare, setCompare] = useState<string[]>(() => load('carro:compare', []))
  const [theme, setTheme] = useState<Theme>(() => load('carro:theme', 'dark'))

  useEffect(() => localStorage.setItem('carro:saved', JSON.stringify(saved)), [saved])
  useEffect(() => localStorage.setItem('carro:compare', JSON.stringify(compare)), [compare])
  useEffect(() => {
    localStorage.setItem('carro:theme', JSON.stringify(theme))
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleSave = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [id, ...s]))

  const toggleCompare = (id: string) =>
    setCompare((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : c.length >= 4 ? c : [...c, id],
    )

  const value: Store = {
    saved,
    toggleSave,
    isSaved: (id) => saved.includes(id),
    compare,
    toggleCompare,
    inCompare: (id) => compare.includes(id),
    clearCompare: () => setCompare([]),
    theme,
    toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore must be used within StoreProvider')
  return v
}
