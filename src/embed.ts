/** Template tag for HTML strings, so editors and formatters treat them as HTML */
export const html = String.raw

export function embed(graphic: string, mount: (root: HTMLElement) => void | Promise<void>) {
  for (const root of document.querySelectorAll<HTMLElement>(`[data-ow-embed="${graphic}"]`)) {
    root.setAttribute("aria-busy", "true")
    Promise.resolve()
      .then(() => mount(root))
      .catch((error) => {
        root.textContent = "Project could not load."
        root.toggleAttribute("data-ready", true)
        console.error(error)
      })
      .finally(() => root.removeAttribute("aria-busy"))
  }
}

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/** The embed's data file, from the folder www sets in data-base, or the dev server root */
export async function loadData<T>(root: HTMLElement, file = "data.json"): Promise<T> {
  const response = await fetch(`${root.dataset.base ?? "/"}${file}`)
  if (!response.ok) throw new Error(`${file}: ${response.status}`)
  return response.json()
}

/** Keys that move focus, and where to */
const STEPS: Record<string, "next" | "previous" | "first" | "last"> = {
  ArrowDown: "next",
  ArrowRight: "next",
  ArrowUp: "previous",
  ArrowLeft: "previous",
  Home: "first",
  End: "last",
}

/**
 * One Tab stop for a list of items, with arrow keys, Home and End moving through them in the
 * order they are shown (a roving tabindex). Items never move in the page, so their CSS
 * transitions and animations are left alone. `shown` returns the visible items in screen order.
 * Call refresh() after a re-sort or when items are added, removed or hidden: Tab then lands on
 * the top item again, unless focus is in the list
 */
export function rovingFocus(list: HTMLElement, shown: () => HTMLElement[]) {
  /** The item Tab lands on: the first shown, or the one focused while focus is in the list */
  let current: HTMLElement | null = null

  function refresh() {
    const items = shown()
    const inside = list.contains(document.activeElement)
    if (!inside || !current || !items.includes(current)) current = items[0] ?? null
    for (const child of list.children)
      if (child instanceof HTMLElement) child.tabIndex = child === current ? 0 : -1
  }

  list.addEventListener("focusin", (event) => {
    const item = shown().find((element) => element === event.target)
    if (!item || item === current) return
    current = item
    refresh()
  })

  list.addEventListener("keydown", (event) => {
    const step = STEPS[event.key]
    const items = shown()
    const at = items.indexOf(event.target as HTMLElement)
    if (!step || at < 0) return
    event.preventDefault()
    const to = {
      next: Math.min(at + 1, items.length - 1),
      previous: Math.max(at - 1, 0),
      first: 0,
      last: items.length - 1,
    }[step]
    items[to].focus()
  })

  refresh()
  return { refresh }
}
