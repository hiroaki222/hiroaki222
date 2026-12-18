import { localize, profile, type Lang, type Profile } from '@portfolio/profile'
import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'lang'
const listeners = new Set<() => void>()

const currentLang = (): Lang => {
  const chosen = localStorage.getItem(STORAGE_KEY)
  if (chosen === 'ja' || chosen === 'en') return chosen
  return navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'
}

/** The storage event carries the choice to the pages that are open inside the windows. */
function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function setLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang)
  listeners.forEach((notify) => notify())
}

/** The pages are drawn in the browser only, so the server value is never shown. */
export const useLang = () => useSyncExternalStore(subscribe, currentLang, () => 'ja' as const)

const profiles: Record<Lang, Profile> = { ja: localize(profile, 'ja'), en: localize(profile, 'en') }

export const useProfile = () => profiles[useLang()]
