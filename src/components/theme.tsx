'use client'

import { useCallback, useEffect, useState } from 'react'
import { SegmentedControl, SegmentedControlItem } from './segmented-control'

export type WithinTheme = 'paper' | 'ink'
export type WithinThemePreference = WithinTheme | 'system'

const STORAGE_KEY = 'within-theme'
const themeListeners = new Set<(theme: WithinTheme) => void>()
const prefListeners = new Set<(pref: WithinThemePreference) => void>()

function resolveSystemTheme(): WithinTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'paper'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper'
}

export function readWithinThemePreference(): WithinThemePreference {
  if (typeof document === 'undefined') return 'paper'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ink' || stored === 'paper' || stored === 'system') return stored
  } catch {}
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'ink' || attr === 'paper') return attr
  return 'paper'
}

export function readWithinTheme(): WithinTheme {
  if (typeof document === 'undefined') return 'paper'
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'ink' || attr === 'paper') return attr
  const pref = readWithinThemePreference()
  return pref === 'system' ? resolveSystemTheme() : pref
}

function applyResolvedTheme(resolved: WithinTheme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-theme-switching', '')
  if (resolved === 'ink') {
    root.setAttribute('data-theme', 'ink')
  } else {
    root.removeAttribute('data-theme')
  }
  void root.offsetHeight
  const schedule =
    typeof globalThis.requestAnimationFrame === 'function'
      ? globalThis.requestAnimationFrame
      : (cb: () => void) => setTimeout(cb, 0)
  schedule(() => {
    root.removeAttribute('data-theme-switching')
  })
  for (const listener of themeListeners) {
    listener(resolved)
  }
}

export function applyWithinThemePreference(pref: WithinThemePreference) {
  if (typeof document === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, pref)
  } catch {}
  const resolved = pref === 'system' ? resolveSystemTheme() : pref
  applyResolvedTheme(resolved)
  for (const listener of prefListeners) {
    listener(pref)
  }
}

export function applyWithinTheme(theme: WithinTheme) {
  applyWithinThemePreference(theme)
}

export function useWithinTheme() {
  const [theme, setThemeState] = useState<WithinTheme>('paper')
  const [preference, setPreferenceState] = useState<WithinThemePreference>('paper')

  useEffect(() => {
    const currentPref = readWithinThemePreference()
    const currentTheme = currentPref === 'system' ? resolveSystemTheme() : readWithinTheme()
    setPreferenceState(currentPref)
    setThemeState(currentTheme)
    if (currentTheme === 'ink') {
      document.documentElement.setAttribute('data-theme', 'ink')
    }
    themeListeners.add(setThemeState)
    prefListeners.add(setPreferenceState)

    const mq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null
    const onSystemChange = () => {
      if (readWithinThemePreference() === 'system') {
        applyResolvedTheme(resolveSystemTheme())
      }
    }
    mq?.addEventListener?.('change', onSystemChange)

    return () => {
      themeListeners.delete(setThemeState)
      prefListeners.delete(setPreferenceState)
      mq?.removeEventListener?.('change', onSystemChange)
    }
  }, [])

  const setTheme = useCallback((next: WithinTheme) => {
    setPreferenceState(next)
    setThemeState(next)
    applyWithinThemePreference(next)
  }, [])

  const setPreference = useCallback((next: WithinThemePreference) => {
    setPreferenceState(next)
    setThemeState(next === 'system' ? resolveSystemTheme() : next)
    applyWithinThemePreference(next)
  }, [])

  return { theme, setTheme, preference, setPreference }
}

export interface ThemeToggleProps {
  className?: string | undefined
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useWithinTheme()
  return (
    <SegmentedControl
      aria-label="Theme"
      value={theme}
      onValueChange={(next) => {
        if (next === 'paper' || next === 'ink') setTheme(next)
      }}
      className={className}
    >
      <SegmentedControlItem value="paper">Paper</SegmentedControlItem>
      <SegmentedControlItem value="ink">Ink</SegmentedControlItem>
    </SegmentedControl>
  )
}
