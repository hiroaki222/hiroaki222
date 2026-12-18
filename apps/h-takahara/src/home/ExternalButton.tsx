import { Button } from '@hiroaki222/design-system'
import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps } from 'react'

/** A link that leaves the site in a new tab, and says so with the arrow. */
export const ExternalButton = ({ children, ...link }: ComponentProps<'a'>) => (
  <Button nativeButton={false} render={<a target="_blank" rel="noreferrer" {...link} />}>{children}<ArrowUpRight size={16} aria-hidden /></Button>
)
