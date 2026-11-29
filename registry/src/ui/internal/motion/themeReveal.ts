// Gooee UI, MIT licence. https://gooee.dev
import { easing, motionMs, prefersReducedMotion } from '../motion'

// The new theme grows from the spot you pressed: the page is snapshot as it is, and the new page opens
// over it in a circle from the button's centre to the farthest corner, at an even pace. The old snapshot
// stays still under it, and no element plays its own colour change meanwhile, so nothing flips piece by
// piece. A second press finishes the running one first. Without View Transitions the page fades in once;
// with reduced motion it changes at once.

let running: ViewTransition | null = null

// Count the grid once and sort it: each step is a look-up. A search held up the first frame.
function radii(x: number, y: number, reach: number, steps: number) {
  const cols = 48, rows = 32
  const d: number[] = []
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) d.push(Math.hypot(((i + 0.5) * innerWidth) / cols - x, ((j + 0.5) * innerHeight) / rows - y))
  d.sort((a, b) => a - b)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const share = 1 - (1 - i / steps) ** 2
    return share >= 1 ? reach : d[Math.min(d.length - 1, Math.max(0, Math.ceil(share * d.length) - 1))]
  })
}

/**
 * Plays the theme change from `origin`. `applyNow` must put the new theme in the page before it returns
 * (or before its promise settles), since the view transition photographs the page right after it: React
 * wraps its update in flushSync, Vue awaits nextTick.
 */
export function themeReveal(origin: Element | null, applyNow: () => void | Promise<void>) {
  const root = document.documentElement
  const ms = motionMs('morph-out')
  if (prefersReducedMotion() || !ms) return void applyNow()
  running?.skipTransition()
  root.dataset.gooeeThemeSwitch = ''
  const done = () => delete root.dataset.gooeeThemeSwitch
  if (typeof document.startViewTransition !== 'function') {
    void applyNow()
    document.body.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: ms * 0.6, easing: easing('morph') }).finished.then(done, done)
    return
  }
  const r = origin?.getBoundingClientRect()
  const x = r ? r.left + r.width / 2 : innerWidth / 2
  const y = r ? r.top + r.height / 2 : 0
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const vt = document.startViewTransition(applyNow)
  running = vt
  vt.ready.then(
    // The share of the screen covered grows at an even, calm pace (ease out): a circle's area grows with
    // the radius squared, so each step's radius is solved for its share; linear in between.
    () =>
      root.animate(
        { clipPath: radii(x, y, reach, 20).map((r) => `circle(${r}px at ${x}px ${y}px)`) },
        { duration: ms, easing: 'linear', pseudoElement: '::view-transition-new(root)' },
      ),
    () => {},
  )
  vt.finished.finally(() => {
    if (running !== vt) return
    running = null
    done()
  })
}

/** Put in <head>, before the page paints, so a saved dark theme never flashes light first. */
export const themeScript = (storageKey = 'gooee-theme') =>
  `try{var t=localStorage.getItem(${JSON.stringify(storageKey)});if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`
