const FLAGS = "https://ordinal.works/assets/flags"

/** A country flag, 4:3 SVG, by two-letter ISO code. Absolute, so local dev uses it too */
export const flagUrl = (code: string) => `${FLAGS}/${code.toLowerCase()}.svg`
