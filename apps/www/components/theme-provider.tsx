"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import { ReactNode } from "react"

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Kept for site components that still expect the local provider while the
  // root app now uses Fumadocs RootProvider, which includes next-themes.
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  )
}
