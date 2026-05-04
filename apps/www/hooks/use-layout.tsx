"use client"

import * as React from "react"

type Layout = "fixed" | "full"

type LayoutProviderProps = {
  children: React.ReactNode
  defaultLayout?: Layout
  forcedLayout?: Layout
  storageKey?: string
}

type LayoutContextValue = {
  forcedLayout?: Layout
  layout: Layout
  setLayout: (layout: Layout | ((layout: Layout) => Layout)) => void
}

const isServer = typeof window === "undefined"
const LayoutContext = React.createContext<LayoutContextValue | undefined>(
  undefined
)

function isLayout(value: string | null): value is Layout {
  return value === "fixed" || value === "full"
}

function saveToStorage(storageKey: string, value: Layout) {
  try {
    localStorage.setItem(storageKey, value)
  } catch {
    // Ignore environments where localStorage is unavailable.
  }
}

function applyLayout(layout: Layout) {
  const root = document.documentElement

  root.classList.remove("layout-fixed", "layout-full")
  root.classList.add(`layout-${layout}`)
}

export function LayoutProvider({
  children,
  defaultLayout = "full",
  forcedLayout,
  storageKey = "layout"
}: LayoutProviderProps) {
  const [layout, setLayoutState] = React.useState<Layout>(() => {
    if (isServer) {
      return defaultLayout
    }

    try {
      const saved = localStorage.getItem(storageKey)
      return isLayout(saved) ? saved : defaultLayout
    } catch {
      return defaultLayout
    }
  })

  const setLayout = React.useCallback(
    (value: Layout | ((layout: Layout) => Layout)) => {
      setLayoutState((previousLayout) => {
        const nextLayout =
          typeof value === "function" ? value(previousLayout) : value

        saveToStorage(storageKey, nextLayout)
        return nextLayout
      })
    },
    [storageKey]
  )

  React.useEffect(() => {
    applyLayout(forcedLayout ?? layout)
  }, [forcedLayout, layout])

  React.useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== storageKey) {
        return
      }

      if (isLayout(event.newValue)) {
        setLayoutState(event.newValue)
        return
      }

      setLayoutState(defaultLayout)
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [defaultLayout, storageKey])

  const value = React.useMemo<LayoutContextValue>(
    () => ({
      forcedLayout,
      layout: forcedLayout ?? layout,
      setLayout
    }),
    [forcedLayout, layout, setLayout]
  )

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = React.useContext(LayoutContext)

  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider.")
  }

  return context
}
