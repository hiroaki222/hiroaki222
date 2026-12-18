import { createFileRoute } from '@tanstack/react-router'
import { ClientPage } from '#/ClientPage'
import { Desktop } from '#/desktop/Desktop'
import desktopCss from '#/desktop/desktop.css?url'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'hiroaki222.com' }], links: [{ rel: 'stylesheet', href: desktopCss }] }),
  component: () => <ClientPage><Desktop /></ClientPage>,
})
