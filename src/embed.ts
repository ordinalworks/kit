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
