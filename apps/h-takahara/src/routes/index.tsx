import { createFileRoute } from '@tanstack/react-router'
import { Home } from '#/home/Home'
import { seoHead } from '#/seo'

export const Route = createFileRoute('/')({ head: () => seoHead('ja'), component: () => <Home lang="ja" /> })
