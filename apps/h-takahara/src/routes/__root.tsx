import designSystemCss from '@hiroaki222/design-system/styles.css?url'
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import themeCss from '#/theme.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    links: [
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter&family=Noto+Sans+JP:wght@400;600&display=swap' },
      { rel: 'stylesheet', href: designSystemCss },
      { rel: 'stylesheet', href: themeCss },
    ],
  }),
  shellComponent: Document,
  component: Outlet,
  notFoundComponent: () => <p className="inset"><a href="/">h-takahara.com</a></p>,
})

function Document({ children }: { children: ReactNode }) {
  const isEnglish = useLocation({ select: ({ pathname }) => pathname.startsWith('/en') })
  return (
    <html lang={isEnglish ? 'en' : 'ja'} data-theme="light">
      <head><HeadContent /></head>
      <body><div id="root">{children}</div><Scripts /></body>
    </html>
  )
}
