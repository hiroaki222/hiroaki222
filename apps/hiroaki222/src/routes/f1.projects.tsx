import { createFileRoute } from '@tanstack/react-router'
import { ClientPage } from '#/ClientPage'
import { f1Head } from '#/f1/head'
import { ProjectsPage } from '#/f1/ProjectsPage'

export const Route = createFileRoute('/f1/projects')({ head: () => f1Head('Projects'), component: () => <ClientPage><ProjectsPage /></ClientPage> })
