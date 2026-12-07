import { slider } from "../src/controls.ts"
import "../src/tooltip.css"
import { embed, rovingFocus } from "../src/embed.ts"
import "../src/controls.css"
// Demos for each piece of the kit, built against the source
import { tooltip } from "../src/tooltip.ts"
import "../src/embed.css"

const BARS = [
  { key: "a", label: "Alpha", value: 90 },
  { key: "b", label: "Bravo", value: 60 },
  { key: "c", label: "Charlie", value: 35 },
  { key: "d", label: "Delta", value: 12 },
]

const area = document.querySelector<HTMLElement>('[data-demo="tooltip"]')!
area.innerHTML = BARS.map(
  ({ key, label, value }) =>
    `<div class="bar" tabindex="0" data-key="${key}"><span>${label}</span><i style="width: ${value}%"></i></div>`
).join("")

tooltip({
  area,
  graphic: "playground",
  keyOf: (target) => (target as Element | null)?.closest<HTMLElement>(".bar")?.dataset.key ?? null,
  fill: (tip, key) => {
    const bar = BARS.find((b) => b.key === key)!
    tip.innerHTML = `<strong>${bar.label}</strong><hr />${bar.value}`
  },
  onChange: (key) => {
    for (const element of area.querySelectorAll<HTMLElement>(".bar"))
      element.toggleAttribute("data-dimmed", key !== null && element.dataset.key !== key)
  },
})

// Sorted rows: they slide with CSS and keep their place in the page
const list = document.querySelector<HTMLElement>('[data-demo="rows"]')!
list.innerHTML = BARS.map(
  ({ key, label, value }) =>
    `<li class="row" data-key="${key}"><span>${label}</span><i style="width: ${value}%"></i></li>`
).join("")
const rowItems = [...list.querySelectorAll<HTMLElement>(".row")]
let ascending = false
const ranked = () =>
  rowItems.toSorted(
    (a, b) => Number(a.style.getPropertyValue("--i")) - Number(b.style.getPropertyValue("--i"))
  )
const place = () =>
  BARS.toSorted((a, b) => (ascending ? a.value - b.value : b.value - a.value)).forEach((bar, i) =>
    list.querySelector<HTMLElement>(`[data-key="${bar.key}"]`)!.style.setProperty("--i", String(i))
  )
place()
const focus = rovingFocus(list, ranked)
document.querySelector('[data-demo="sort"]')!.addEventListener("click", () => {
  ascending = !ascending
  place()
  focus.refresh()
})

// Controls
const controls = document.querySelector<HTMLElement>('[data-demo="controls"]')!

/** Markup under each control, from the demo itself, before scripts change it */
const dedent = (text: string) => {
  const lines = text.split("\n")
  const indent = Math.min(
    ...lines
      .slice(1)
      .filter((line) => line.trim())
      .map((line) => line.search(/\S/))
  )
  return lines.map((line, i) => (i ? line.slice(indent) : line)).join("\n")
}
for (const control of Array.from(controls.children)) {
  const code = document.createElement("pre")
  code.textContent = dedent(control.outerHTML)
  control.after(code)
}

slider(controls.querySelector("input")!)
const toggle = controls.querySelector<HTMLButtonElement>(".vz-switch")!
toggle.addEventListener("click", () =>
  toggle.setAttribute("aria-checked", String(toggle.getAttribute("aria-checked") !== "true"))
)

// Loading: mounts after a fake slow fetch
const FAKE_DELAY = 2000

const mountLoading = async (root: HTMLElement) => {
  await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY))
  root.innerHTML = "<p>Loaded.</p>"
  root.toggleAttribute("data-ready", true)
}

embed("loading", mountLoading)

document.querySelector('[data-demo="reload"]')!.addEventListener("click", () => {
  const root = document.querySelector<HTMLElement>('[data-ow-embed="loading"]')!
  root.replaceChildren()
  root.removeAttribute("data-ready")
  embed("loading", mountLoading)
})
