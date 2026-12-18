export type Lang = 'ja' | 'en'

/** Puts the text of one language under the plain key: in English `name` takes the value of `nameEn` where there is one. */
export function localize<T>(value: T, lang: Lang): T {
  if (Array.isArray(value)) return value.map((item) => localize(item, lang)) as T
  if (value === null || typeof value !== 'object') return value
  const source = value as Record<string, unknown>
  const suffix = lang === 'en' ? 'En' : 'Ja'
  return Object.fromEntries(Object.entries(source).map(([key, own]) => [key, localize(source[key + suffix] ?? own, lang)])) as T
}
