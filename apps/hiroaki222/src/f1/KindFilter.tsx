import type { ProjectKind } from '@portfolio/profile'
import { useLang } from '#/lang'
import { KIND_LABELS, KINDS } from './projectKinds'

export function KindFilter({ hiddenKinds, onToggle }: { hiddenKinds: ProjectKind[]; onToggle: (kind: ProjectKind) => void }) {
  const labels = KIND_LABELS[useLang()]
  return (
    <fieldset className="kind-filter">
      <legend>Filter</legend>
      {KINDS.map((kind) => <label key={kind}><input type="checkbox" checked={!hiddenKinds.includes(kind)} onChange={() => onToggle(kind)} /><span>{labels[kind]}</span></label>)}
    </fieldset>
  )
}
