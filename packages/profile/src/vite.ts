import type { Plugin } from 'vite'
import { dataDirectory, loadProfile } from './load.ts'

const VIRTUAL_ID = 'virtual:profile'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

/** Validates the Markdown at build time, so that no YAML parser or schema reaches the browser. */
export const profileData = (): Plugin => ({
  name: 'profile-data',
  resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
  load: (id) => (id === RESOLVED_ID ? `export const profile = ${JSON.stringify(loadProfile())}` : undefined),
  configureServer(server) {
    server.watcher.add(dataDirectory)
    server.watcher.on('all', (_event, path) => {
      if (path.startsWith(dataDirectory)) void server.restart()
    })
  },
})
