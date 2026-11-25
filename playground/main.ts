// Demos for each piece of the kit, built against the source
import { tooltip } from "../src/tooltip.ts"
import "../src/tooltip.css"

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
    tip.innerHTML = `<strong>${bar.label}</strong><br />${bar.value}`
  },
  onChange: (key) => {
    for (const element of area.querySelectorAll<HTMLElement>(".bar"))
      element.toggleAttribute("data-dimmed", key !== null && element.dataset.key !== key)
  },
})
