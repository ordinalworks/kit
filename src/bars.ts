import { millions } from "./format.ts"

export interface Bar {
  label: string
  value: number
  /** Parts of the value with their colours. One part when unsplit */
  parts: { value: number; colour: string }[]
}

export interface KeyItem {
  label: string
  /** Palette name, such as rose-500 */
  colour: string
}

/** Data for the Bars component in www */
export interface BarChart {
  title: string
  bars: { label: string; value: string; size: number; parts: { size: number; colour: string }[] }[]
  key?: KeyItem[]
}

const share = (value: number, of: number) => Math.round((value / of) * 1000) / 1000

/** Sizes are shares of the largest bar, parts shares of their bar. Values default to £m */
export function bars(
  title: string,
  list: Bar[],
  { key, format = millions }: { key?: KeyItem[]; format?: (value: number) => string } = {}
): BarChart {
  const max = Math.max(...list.map((bar) => bar.value))
  return {
    title,
    bars: list.map(({ label, value, parts }) => ({
      label,
      value: format(value),
      size: share(Math.max(0, value), max),
      parts: parts.map((part) => ({
        size: value > 0 ? share(part.value, value) : 1,
        colour: part.colour,
      })),
    })),
    ...(key && { key }),
  }
}
