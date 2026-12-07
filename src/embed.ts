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

/**
 * Puts items in the page in the order they are shown, once they have slid there, so Tab follows
 * the screen. Moving them straight away would cancel their CSS transitions. Keeps focus
 */
export function reorder(list: HTMLElement, items: HTMLElement[], after: number) {
  clearTimeout(timers.get(list))
  timers.set(
    list,
    window.setTimeout(() => {
      const focused = document.activeElement
      list.append(...items)
      if (focused instanceof HTMLElement && list.contains(focused))
        focused.focus({ preventScroll: true })
    }, after)
  )
}

const timers = new WeakMap<HTMLElement, number>()
