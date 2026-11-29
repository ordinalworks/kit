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
  bars: {
    label: string
    value: string
    size: number
    /** Where the bar starts, as a share of the width. Signed charts only */
    start?: number
    parts: { size: number; colour: string }[]
  }[]
  key?: KeyItem[]
}

const share = (value: number, of: number) => Math.round((value / of) * 1000) / 1000

/** Sizes are shares of the largest bar, parts shares of their bar. Values default to £m.
 * Signed charts draw negative bars left of a zero line; otherwise they are empty */
export function bars(
  title: string,
  list: Bar[],
  {
    key,
    format = millions,
    signed = false,
  }: { key?: KeyItem[]; format?: (value: number) => string; signed?: boolean } = {}
): BarChart {
  const max = Math.max(...list.map((bar) => bar.value))
  const min = signed ? Math.min(0, ...list.map((bar) => bar.value)) : 0
  const span = max - min
  return {
    title,
    bars: list.map(({ label, value, parts }) => ({
      label,
      value: format(value),
      size: share(signed ? Math.abs(value) : Math.max(0, value), span),
      ...(signed && { start: share(Math.min(value, 0) - min, span) }),
      parts: parts.map((part) => ({
        size: value !== 0 && (signed || value > 0) ? share(part.value, value) : 1,
        colour: part.colour,
      })),
    })),
    ...(key && { key }),
  }
}
