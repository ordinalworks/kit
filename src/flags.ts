const FLAGS = "https://ordinal.works/assets/flags"

export const flagUrl = (code: string, width: 32 | 64 = 64) =>
  `${FLAGS}/${width}/${code.toLowerCase()}.webp`
