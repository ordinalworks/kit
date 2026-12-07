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
