const MINUS = "−"

const POUNDS = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
})

const compact = (min: number, max: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    notation: "compact",
    minimumFractionDigits: min,
    maximumFractionDigits: max,
  })

const BN = compact(0, 1)
const BN_ALIGNED = compact(1, 1)
const SMALL = compact(0, 1)
const WHOLE = compact(0, 0)

/** Typographic minus in place of a hyphen */
const minus = (text: string) => text.replace("-", MINUS)

/** Whole pounds: £1,235 */
export const pounds = (n: number) => minus(POUNDS.format(n))

/** A £m figure as £bn to one decimal, or whole £m (one decimal under £10m). `aligned` keeps a trailing .0 in £bn */
export function millions(m: number, { aligned = false } = {}) {
  const size = Math.abs(m)
  return minus(millionsFormat(size, aligned).format(m * 1e6))
}

function millionsFormat(size: number, aligned: boolean) {
  if (size >= 1000) return aligned ? BN_ALIGNED : BN
  return size < 10 ? SMALL : WHOLE
}

/** A share as a CSS percentage, rounded: 0.1234 to 12.3% */
export const pct = (share: number, digits = 1) => `${(share * 100).toFixed(digits)}%`

const SUFFIXES = ["th", "st", "nd", "rd"]

/** 1st, 2nd, 3rd, 4th, 11th, 21st */
export function ordinal(n: number) {
  const tens = n % 100
  return n + (SUFFIXES[(tens - 20) % 10] ?? SUFFIXES[tens] ?? SUFFIXES[0])
}
