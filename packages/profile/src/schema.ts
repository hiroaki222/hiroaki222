import { z } from 'zod'

const nullableString = z.string().nullable()
const optionalNullableString = z.string().nullable().optional()

export const educationEntrySchema = z.object({
  years: z.string(),
  institution: z.string(),
  program: z.string(),
  note: nullableString,
  yearsEn: z.string().optional(),
  institutionEn: z.string().optional(),
  programEn: z.string().optional(),
  noteEn: optionalNullableString,
  swatch: z.string().optional(),
  swatchColor: z.string().optional(),
  todo: z.boolean().optional(),
  // 在籍が終わった所属. 名称・説明をグレーに落として現所属と区別する (todo と違い内容は確定済み).
  former: z.boolean().optional(),
  details: z.array(z.string()).optional(),
  detailsEn: z.array(z.string()).optional(),
})

export const loanEntrySchema = z.object({
  years: z.string(),
  yearsEn: z.string().optional(),
  institution: z.string(),
  institutionEn: z.string().optional(),
})

export const skillGroupSchema = z.object({
  label: z.string(),
  labelEn: z.string(),
  items: z.array(z.string()),
})

export const assessmentAxisSchema = z.object({
  key: z.string(),
  label: z.string(),
  score: z.number().int().min(0).max(99),
  note: z.string().optional(),
  noteJa: z.string().optional(),
})

export const assessmentSchema = z.object({
  date: z.string(),
  method: z.string(),
  methodJa: z.string().optional(),
  overall: z.number().int().min(0).max(99),
  axes: z.array(assessmentAxisSchema),
})

export const ratingSchema = z.object({
  positions: z.array(z.string()).min(1),
  skillMoves: z.number().int().min(1).max(5),
  weakFoot: z.number().int().min(1).max(5),
  playstyles: z.array(
    z.object({
      label: z.string(),
      ja: z.string(),
      en: z.string().optional(),
    }),
  ),
  subStats: z.array(
    z.object({
      key: z.string(),
      items: z.array(
        z.object({
          label: z.string(),
          score: z.number().int().min(0).max(99),
          why: z.string().optional(),
          whyEn: z.string().optional(),
        }),
      ),
    }),
  ),
})

/** Most relevant to a reader who hires first. */
export const projectKinds = ['client', 'research', 'internship', 'oss', 'personal'] as const

const releaseMonth = z.string().regex(/^\d{4}-\d{2}$/, 'releaseDate must be YYYY-MM')

export const projectSchema = z.strictObject({
  releaseDate: releaseMonth,
  ongoing: z.boolean(),
  kind: z.enum(projectKinds),
  name: z.string(),
  nameEn: z.string().optional(),
  tagline: z.string(),
  taglineEn: z.string(),
  description: z.string(),
  descriptionEn: z.string(),
  role: z.string(),
  roleEn: z.string(),
  url: z.url().optional(),
  deployUrl: z.url().optional(),
  stack: z.array(z.string()).min(1),
})

export const publicationSchema = z.strictObject({
  releaseDate: releaseMonth,
  name: z.string(),
  nameEn: z.string().optional(),
  description: z.string(),
  descriptionEn: z.string(),
  venue: z.string(),
  venueEn: z.string(),
  authorship: z.string(),
  authorshipEn: z.string(),
  url: z.url().optional(),
  urlEn: z.url().optional(),
})

export const summarySchema = z.strictObject({
  summary: z.string(),
  summaryEn: z.string(),
  activities: z.array(z.strictObject({ kind: z.enum(['development', 'research']), text: z.string(), textEn: z.string() })),
  facts: z.array(z.strictObject({ term: z.string(), termEn: z.string(), detail: z.string(), detailEn: z.string() })),
})

export const metaSchema = z.object({
  nameJa: z.string(),
  nameEn: z.string(),
  nameEnFirst: z.string(),
  nameEnLast: z.string(),
  role: z.string(),
  roleShort: z.string(),
  seoDescription: z.string(),
  seoDescriptionEn: z.string(),
  sites: z.array(z.url()).min(1),
  tagline: z.string(),
  shirtNumber: z.string(),
  nation: z.string(),
  nationCode: z.string(),
  location: z.string(),
  birthplace: z.string(),
  birthDate: optionalNullableString,
  foot: z.string(),
  licences: z.array(z.object({ ja: z.string(), en: z.string().optional() })).optional(),
  careerCounts: z
    .object({
      projects: z.number().int().nonnegative().optional(),
      publications: z.number().int().nonnegative().optional(),
    })
    .optional(),
  currentSeason: z.string(),
  joined: z.string(),
  club: z.object({
    name: z.string(),
    nameJa: z.string(),
    label: z.string(),
    since: z.string(),
    class: z.string(),
    lab: optionalNullableString,
    labEn: optionalNullableString,
  }),
  contact: z.object({
    github: z.url(),
    githubHandle: z.string(),
    web: z.url(),
    webLabel: z.string(),
    emailUser: optionalNullableString,
    emailDomain: optionalNullableString,
  }),
})

export const bioSchema = z.object({
  bio: z.array(z.string()).min(1),
  bioEn: z.array(z.string()).min(1),
  bioShort: z.array(z.string()).min(1),
  bioShortEn: z.array(z.string()).min(1),
  hobbies: z.array(z.strictObject({
    id: z.enum(['dj', 'f1', 'football']),
    name: z.string(),
    nameEn: z.string().optional(),
  })),
  photo: z.string().optional(),
  quote: z.string(),
  quoteEn: z.string().optional(),
  quoteBy: z.string().optional(),
})

export const educationSchema = z.object({
  education: z.array(educationEntrySchema),
})

export const skillsSchema = z.object({
  assessment: assessmentSchema,
  skills: z.array(skillGroupSchema),
})

export const workSchema = z.object({
  work: z.array(educationEntrySchema),
  internshipDigest: loanEntrySchema.extend({ program: z.string(), programEn: z.string() }),
  internships: z.array(loanEntrySchema),
})

export const researchSchema = z.object({
  research: z.string(),
  researchEn: z.string().optional(),
})

export const ratingCollectionSchema = z.object({
  rating: ratingSchema,
})

export type EducationEntry = z.infer<typeof educationEntrySchema>
export type LoanEntry = z.infer<typeof loanEntrySchema>
export type SkillGroup = z.infer<typeof skillGroupSchema>
export type AssessmentAxis = z.infer<typeof assessmentAxisSchema>
export type Assessment = z.infer<typeof assessmentSchema>
export type Rating = z.infer<typeof ratingSchema>
export type ProjectKind = (typeof projectKinds)[number]
export type Project = z.infer<typeof projectSchema> & { slug: string }
export type Publication = z.infer<typeof publicationSchema> & { slug: string }

export type Profile = z.infer<typeof metaSchema> &
  z.infer<typeof bioSchema> &
  z.infer<typeof educationSchema> &
  z.infer<typeof skillsSchema> &
  z.infer<typeof summarySchema> &
  z.infer<typeof workSchema> &
  z.infer<typeof researchSchema> &
  z.infer<typeof ratingCollectionSchema> & {
    /** Newest first. */
    projects: Project[]
    /** Newest first. */
    publications: Publication[]
  }
