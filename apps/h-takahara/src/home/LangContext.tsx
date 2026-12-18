import { localize, profile, type Lang, type Profile } from '@portfolio/profile'
import { createContext, use, type ReactNode } from 'react'
import { copyIn } from '#/copy'

/** DJ tools are shown on the playground only. */
const PLAYGROUND_ONLY_SLUGS = ['transcrate', 'decktime']
const businessProfile: Profile = { ...profile, projects: profile.projects.filter(({ slug }) => !PLAYGROUND_ONLY_SLUGS.includes(slug)) }
const profiles: Record<Lang, Profile> = { ja: localize(businessProfile, 'ja'), en: localize(businessProfile, 'en') }

const LangContext = createContext<Lang>('ja')

export const LangProvider = ({ lang, children }: { lang: Lang; children: ReactNode }) => <LangContext value={lang}>{children}</LangContext>

export function useContent() {
  const lang = use(LangContext)
  return { lang, copy: copyIn(lang), profile: profiles[lang] }
}
