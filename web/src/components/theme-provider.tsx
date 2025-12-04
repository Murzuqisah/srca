"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme, type ThemeProviderProps as NextThemeProviderProps } from "next-themes"
import { ClientOnly } from "./client-only"

type ThemeProviderProps = NextThemeProviderProps

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <ClientOnly>
      <NextThemesProvider {...props}>{children}</NextThemesProvider>
    </ClientOnly>
  )
}

export { useTheme }
