import { useLang, useProfile } from '#/lang'
import { AppIcon } from './AppIcon'
import { Character } from './Character'
import cream from './characters/cream.webp'
import dj from './characters/dj.webp'
import f1 from './characters/f1.webp'
import football from './characters/football.webp'
import meadow from './characters/meadow.webp'
import red from './characters/red.webp'
import { useCopy } from './copy'

const HOBBY_PICTURES = { dj, f1, football }

export function Bio() {
  const lang = useLang()
  const { nameJa, nameEn, bioShort, hobbies } = useProfile()
  const copy = useCopy()
  return (
    <article className="bio">
      <div className="banner" style={{ backgroundImage: `url("${meadow}")` }}>
        <Character src={cream} name={copy.dogs.cream} line={copy.bark} />
        <Character src={red} name={copy.dogs.red} line={copy.bark} />
      </div>
      <div className="paper">
        <header><AppIcon name="bio" /><h1>{lang === 'ja' ? nameJa : nameEn}</h1></header>
        {bioShort.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h2>{copy.hobbies}</h2>
        <ul className="hobbies">
          {hobbies.map(({ id, name }) => (
            <li key={id}><Character src={HOBBY_PICTURES[id]} name={name} line={copy.hobbyLines[id]} /><strong>{name}</strong></li>
          ))}
        </ul>
      </div>
    </article>
  )
}
