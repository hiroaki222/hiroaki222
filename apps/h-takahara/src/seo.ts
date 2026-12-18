import { localize, profile, type Lang } from '@portfolio/profile'

const ORIGIN = 'https://h-takahara.com'
const PATHS: Record<Lang, string> = { ja: '/', en: '/en/' }
const OG_IMAGE = `${ORIGIN}/og.png`

const { nameJa, nameEn, nameEnFirst, nameEnLast, role, roleShort, club, nation, sites, contact } = profile

/** Tells search engines that both domains and the GitHub account are the same person. */
const person = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: nameJa,
  alternateName: [nameEn, nameJa.replace(/\s/g, '')],
  givenName: nameEnFirst,
  familyName: nameEnLast,
  url: `${ORIGIN}/`,
  image: OG_IMAGE,
  jobTitle: role,
  affiliation: { '@type': 'CollegeOrUniversity', name: club.name, alternateName: club.nameJa },
  nationality: nation,
  description,
  sameAs: [...sites.filter((site) => site !== ORIGIN), contact.github],
})

export function seoHead(lang: Lang) {
  const description = localize(profile, lang).seoDescription
  const title = lang === 'ja' ? `${nameJa} (${nameEn}) | ${roleShort}` : `${nameEn} (${nameJa}) | ${roleShort}`
  const url = ORIGIN + PATHS[lang]
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...Object.entries({
        'og:type': 'profile', 'og:site_name': 'h-takahara.com', 'og:url': url, 'og:title': title, 'og:description': description,
        'og:image': OG_IMAGE, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': title,
        'og:locale': lang === 'ja' ? 'ja_JP' : 'en_US', 'profile:first_name': nameEnFirst, 'profile:last_name': nameEnLast,
      }).map(([property, content]) => ({ property, content })),
    ],
    links: [
      { rel: 'canonical', href: url },
      ...Object.entries(PATHS).map(([hrefLang, path]) => ({ rel: 'alternate', hrefLang, href: ORIGIN + path })),
      { rel: 'alternate', hrefLang: 'x-default', href: ORIGIN + PATHS.ja },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(person(description)) }],
  }
}
