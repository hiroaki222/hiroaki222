/// <reference path="./virtual.d.ts" />
export { profile } from 'virtual:profile'
export { localize, type Lang } from './localize.ts'
export type * from './schema.ts'


/** '2026-09' as it is shown: '2026.09'. */
export const displayMonth = (releaseDate: string) => releaseDate.replace('-', '.')
