import type { Lang, ProjectKind } from '@portfolio/profile'

type Copy = {
  anchors: Record<'projects' | 'research' | 'career' | 'skills', string>
  anchorsLabel: string
  bio: string
  contact: string
  contactLine: string
  contactMe: string
  copied: string
  copyFailed: string
  email: string
  kinds: Record<ProjectKind, string>
  otherLanguage: string
  playgroundLabel: string
  project: Record<'list' | 'name' | 'kind' | 'tagline' | 'period' | 'detail' | 'role' | 'stack' | 'open', string>
  paper: Record<'name' | 'venue' | 'authorship' | 'period' | 'detail' | 'open', string>
  career: string
  education: string
  showLess: (count: number) => string
  showMore: (count: number) => string
  joinClauses: (clauses: string[]) => string
  joinItems: (items: string[]) => string
}

const ja: Copy = {
  anchors: { projects: 'プロダクト', research: '研究', career: '経歴', skills: '技術' },
  anchorsLabel: 'ページ内',
  bio: 'プロフィール',
  contact: '連絡先',
  contactLine: '業務委託のご依頼や採用のご連絡はこちらのメールにお願いします。',
  contactMe: '連絡する',
  copied: 'コピーしました',
  copyFailed: 'コピーできませんでした',
  email: 'メールアドレス',
  kinds: { client: '業務', research: '研究', internship: 'インターン', oss: 'OSS', personal: '個人' },
  otherLanguage: 'English',
  playgroundLabel: '~/playground (hiroaki222.com を新しいタブで開く)',
  project: { list: 'プロダクト', name: '名称', kind: '種別', tagline: '概要', period: '公開', detail: 'プロダクトの詳細', role: '担当', stack: '使った技術', open: '開く' },
  paper: { name: '題目', venue: '発表先', authorship: '著者', period: '発表', detail: '研究の詳細', open: '論文' },
  career: '実務経験',
  education: '学歴',
  showLess: (count) => `${count} 件だけ表示`,
  showMore: (count) => `ほか ${count} 件を表示`,
  joinClauses: (clauses) => clauses.join('。'),
  joinItems: (items) => items.join('、'),
}

const en: Copy = {
  anchors: { projects: 'Projects', research: 'Research', career: 'Career', skills: 'Skills' },
  anchorsLabel: 'On this page',
  bio: 'About me',
  contact: 'Contact',
  contactLine: 'For contract work or hiring, please email me.',
  contactMe: 'Contact',
  copied: 'Copied',
  copyFailed: 'Could not copy',
  email: 'Email address',
  kinds: { client: 'Client work', research: 'Research', internship: 'Internship', oss: 'OSS', personal: 'Personal' },
  otherLanguage: '日本語',
  playgroundLabel: '~/playground (opens hiroaki222.com in a new tab)',
  project: { list: 'Projects', name: 'Name', kind: 'Type', tagline: 'Summary', period: 'Released', detail: 'Project details', role: 'Role', stack: 'Built with', open: 'Open' },
  paper: { name: 'Title', venue: 'Venue', authorship: 'Authorship', period: 'Published', detail: 'Publication details', open: 'Paper' },
  career: 'Work experience',
  education: 'Education',
  showLess: (count) => `Show only ${count}`,
  showMore: (count) => `Show ${count} more`,
  joinClauses: (clauses) => clauses.join('. '),
  joinItems: (items) => items.join(', '),
}

const copies: Record<Lang, Copy> = { ja, en }

export const copyIn = (lang: Lang) => copies[lang]
