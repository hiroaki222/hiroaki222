import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { z } from 'zod'
import {
  bioSchema, educationSchema, metaSchema, projectSchema, publicationSchema, ratingCollectionSchema, researchSchema, skillsSchema, summarySchema, workSchema,
  type Profile,
} from './schema.ts'

export const dataDirectory = join(import.meta.dirname, '../data')

function readFrontmatter<T>(path: string, schema: z.ZodType<T>): T {
  const frontmatter = readFileSync(join(dataDirectory, path), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1]
  if (!frontmatter) throw new Error(`${path} has no frontmatter`)
  const result = schema.safeParse(parse(frontmatter))
  if (!result.success) throw new Error(`${path}: ${result.error.message}`)
  return result.data
}

const readNewestFirst = <T extends { releaseDate: string }>(folder: string, schema: z.ZodType<T>) =>
  readdirSync(join(dataDirectory, folder))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => ({ slug: file.slice(0, -'.md'.length), ...readFrontmatter(join(folder, file), schema) }))
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))

export const loadProfile = (): Profile => ({
  ...readFrontmatter('meta.md', metaSchema),
  ...readFrontmatter('summary.md', summarySchema),
  ...readFrontmatter('bio.md', bioSchema),
  ...readFrontmatter('education.md', educationSchema),
  ...readFrontmatter('skills.md', skillsSchema),
  ...readFrontmatter('work.md', workSchema),
  ...readFrontmatter('research.md', researchSchema),
  ...readFrontmatter('rating.md', ratingCollectionSchema),
  projects: readNewestFirst('projects', projectSchema),
  publications: readNewestFirst('publications', publicationSchema),
})
