import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      // Only h-takahara.com is meant to be found by search.
      { name: 'robots', content: 'noindex' },
    ],
    links: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
  }),
  shellComponent: Document,
  component: Outlet,
  notFoundComponent: () => <a href="/">hiroaki222.com</a>,
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  )
}
