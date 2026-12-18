import { expect, test } from 'bun:test'
import { loadProfile } from './load.ts'
import { localize } from './localize.ts'

const profile = loadProfile()

test('English replaces the plain key at every depth', () => {
  const english = localize(profile, 'en')
  expect(english.facts[0].term).toBe('Now')
  expect(english.projects.find(({ slug }) => slug === 'nippo')?.name).toBe('Daily Report System')
})

test('a name without a translation is kept', () => {
  expect(localize(profile, 'en').projects.find(({ slug }) => slug === 'koe')?.name).toBe('koe')
})

test('the English copy a visitor reads has no Japanese left', () => {
  const { summary, facts, bio, bioShort, hobbies, skills, work, internshipDigest, education, projects, publications } = localize(profile, 'en')
  const shown = [
    summary, facts.map(({ term, detail }) => [term, detail]), bio, bioShort, hobbies, skills.map(({ label, items }) => [label, items]),
    [...work, ...education, internshipDigest].map(({ years, institution, program }) => [years, institution, program]), work.map(({ note }) => note),
    projects.map(({ name, tagline, description, role }) => [name, tagline, description, role]),
    publications.map(({ description, venue, authorship }) => [description, venue, authorship]),
  ]
  expect(JSON.stringify(shown)).not.toMatch(/[\u3040-\u30ff\u4e00-\u9fff]/)
})

test('projects and publications are newest first', () => {
  for (const entries of [profile.projects, profile.publications]) {
    const dates = entries.map(({ releaseDate }) => releaseDate)
    expect(dates).toEqual(dates.toSorted().reverse())
  }
})
