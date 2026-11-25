export function embed(graphic: string, mount: (root: HTMLElement) => void | Promise<void>) {
  for (const root of document.querySelectorAll<HTMLElement>(`[data-ow-embed="${graphic}"]`)) {
    Promise.resolve()
      .then(() => mount(root))
      .catch((error) => {
        root.textContent = "Project could not load."
        root.toggleAttribute("data-ready", true)
        console.error(error)
      })
  }
}

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches
