const LAST_WALLPAPER = 'last-wallpaper'

/** A random wallpaper for each visit, never the one shown last time. */
export function pickWallpaper(wallpapers: string[]) {
  const last = localStorage.getItem(LAST_WALLPAPER)
  const candidates = wallpapers.filter((wallpaper) => wallpaper !== last)
  const picked = candidates[Math.floor(Math.random() * candidates.length)]
  localStorage.setItem(LAST_WALLPAPER, picked)
  return picked
}
