import { useState } from 'react'
import { AppIcon, type IconName } from './AppIcon'
import { useCopy } from './copy'

// trash/<folder>/<picture> shows up here as it is on disk. The English names are in copy.ts.
const folders = new Map<string, { name: string; src: string }[]>()
for (const [path, src] of Object.entries(import.meta.glob<string>('./trash/*/*', { eager: true, import: 'default' }))) {
  const [folder, name] = path.slice('./trash/'.length).split('/')
  folders.set(folder, [...(folders.get(folder) ?? []), { name, src }])
}

export function Trash({ openApp }: { openApp: (id: IconName) => void }) {
  const copy = useCopy()
  const [openFolder, setOpenFolder] = useState<string | null>(null)

  if (openFolder === null) {
    return (
      <ul className="folders">
        {[...folders.keys()].map((folder) => (
          <li key={folder}><button type="button" onClick={() => setOpenFolder(folder)}><AppIcon name="projects" /><span>{copy.trashName(folder)}</span></button></li>
        ))}
        <li><button type="button" onClick={() => openApp('aiSlop')}><AppIcon name="aiSlop" /><span>ai-slop.html</span></button></li>
      </ul>
    )
  }
  return (
    <div className="folder">
      <nav><button type="button" aria-label={copy.backToTrash} onClick={() => setOpenFolder(null)}>‹</button><strong>{copy.trashName(openFolder)}</strong></nav>
      <ul className="pictures">
        {folders.get(openFolder)!.map(({ name, src }) => <li key={name}><figure><img src={src} alt="" /><figcaption>{copy.trashName(name)}</figcaption></figure></li>)}
      </ul>
    </div>
  )
}
