import { createFileRoute } from '@tanstack/react-router'
import { ClientPage } from '#/ClientPage'
import { DriverPage } from '#/f1/DriverPage'
import { f1Head } from '#/f1/head'

export const Route = createFileRoute('/f1/')({ head: () => f1Head(), component: () => <ClientPage><DriverPage /></ClientPage> })
