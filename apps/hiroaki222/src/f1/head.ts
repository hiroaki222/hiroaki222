import { profile } from '@portfolio/profile'
import f1Css from './styles/f1.css?url'

const FONTS = 'https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&family=Dela+Gothic+One&family=Kode+Mono:wght@400;700&family=Oxanium:wght@400;600;700&display=swap'
const SITE_TITLE = `${profile.nameJa} (${profile.nameEn}) | ${profile.roleShort}`

export const f1Head = (pageTitle?: string) => ({
  meta: [{ title: pageTitle ? `${pageTitle} | ${SITE_TITLE}` : SITE_TITLE }],
  links: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },
    { rel: 'stylesheet', href: FONTS },
    { rel: 'stylesheet', href: f1Css },
  ],
})
