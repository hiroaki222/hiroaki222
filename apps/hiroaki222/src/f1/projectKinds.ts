import type { Lang, ProjectKind } from '@portfolio/profile'

export const KIND_LABELS: Record<Lang, Record<ProjectKind, string>> = {
  ja: { client: '業務', research: '研究', internship: 'インターン', oss: 'OSS', personal: '個人' },
  en: { client: 'Client', research: 'Research', internship: 'Internship', oss: 'OSS', personal: 'Personal' },
}

export const KINDS = Object.keys(KIND_LABELS.ja) as ProjectKind[]
