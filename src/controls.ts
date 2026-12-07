let count = 0

/** A page-unique id, for label for= and aria links. Safe when an embed mounts twice */
export const uid = (name: string) => `vz-${name}-${(count += 1)}`

/** Option tags from { value: label } */
export const options = (choices: Record<string, string>) =>
  Object.entries(choices)
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("")

export function slider(input: HTMLInputElement) {
  const update = () => {
    const min = Number(input.min || 0)
    const max = Number(input.max || 100)
    const progress = max > min ? (Number(input.value) - min) / (max - min) : 0
    input.style.setProperty("--vz-slider-progress", `${progress * 100}%`)
  }
  input.addEventListener("input", update)
  update()
  return update
}
