import { createFileRoute } from '@tanstack/react-router'
import { Home } from '#/home/Home'
import { seoHead } from '#/seo'

export const Route = createFileRoute('/en')({ head: () => seoHead('en'), component: () => <Home lang="en" /> })
