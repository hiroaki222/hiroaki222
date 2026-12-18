import type { Lang, ProjectKind } from '@portfolio/profile'
import { useLang } from '#/lang'

const englishTrashNames: Record<string, string> = {
  '壁紙の失敗作': 'Failed wallpapers',
  '全員キツネになった.webp': 'Everyone turned into a fox.webp',
  '動物のはずだった.webp': 'Meant to be animals.webp',
  '融合した自転車組.webp': 'Cyclists fused together.webp',
}

const ja = {
  all: 'すべて',
  backToTrash: 'ゴミ箱に戻る',
  bark: 'わん!',
  closeWindow: (title: string) => `${title} を閉じる`,
  desktop: 'デスクトップ',
  dogs: { cream: 'クリームのトイプードル', red: 'レッドのトイプードル' },
  folders: 'フォルダ',
  hobbies: '好きなもの',
  hobbyLines: { dj: '♪', f1: 'I have the seat full of water, like full of water.', football: 'ゴール!' },
  joinItems: (items: string[]) => items.join('、'),
  kinds: { client: '業務', research: '研究', internship: 'インターン', oss: 'OSS', personal: '個人' } as Record<ProjectKind, string>,
  info: { kind: '種類', released: '公開', role: '担当' },
  minimizeWindow: (title: string) => `${title} をしまう`,
  opensInNewTab: (name: string) => `${name} (新しいタブで開く)`,
  otherLanguage: 'English',
  rationale: 'スコア根拠 (GitHub)',
  trash: 'ゴミ箱',
  trashName: (name: string) => name,
  zoomWindow: (title: string) => `${title} を拡大`,
}

const en: typeof ja = {
  all: 'All',
  backToTrash: 'Back to Trash',
  bark: 'Woof!',
  closeWindow: (title) => `Close ${title}`,
  desktop: 'Desktop',
  dogs: { cream: 'Cream toy poodle', red: 'Red toy poodle' },
  folders: 'Folders',
  hobbies: 'Things I like',
  hobbyLines: { dj: '♪', f1: 'I have the seat full of water, like full of water.', football: 'Goal!' },
  joinItems: (items) => items.join(', '),
  kinds: { client: 'Client work', research: 'Research', internship: 'Internship', oss: 'OSS', personal: 'Personal' },
  info: { kind: 'Kind', released: 'Released', role: 'Role' },
  minimizeWindow: (title) => `Minimize ${title}`,
  opensInNewTab: (name) => `${name} (opens in a new tab)`,
  otherLanguage: '日本語',
  rationale: 'Why these scores (GitHub)',
  trash: 'Trash',
  trashName: (name) => englishTrashNames[name] ?? name,
  zoomWindow: (title) => `Zoom ${title}`,
}

const copies: Record<Lang, typeof ja> = { ja, en }

export const useCopy = () => copies[useLang()]
