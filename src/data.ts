// For project pipelines, which run in Node: CSV, JSON and sources files, fetching and thumbnails
import { execFileSync } from "node:child_process"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const USER_AGENT = "Mozilla/5.0 (data fetch)"

/** Parses CSV with quoted fields, which may hold commas, newlines and doubled quotes */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]]
  let field = ""
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') field += text[i++]
      else if (char === '"') quoted = false
      else field += char
    } else if (char === '"') quoted = true
    else if (char === ",") {
      rows.at(-1)!.push(field.trim())
      field = ""
    } else if (char === "\n") {
      rows.at(-1)!.push(field.trim())
      rows.push([])
      field = ""
    } else if (char !== "\r") field += char
  }
  if (field || rows.at(-1)!.length) rows.at(-1)!.push(field.trim())
  const [header, ...body] = rows.filter((row) => row.length > 1 || row[0])
  return body.map((row) => Object.fromEntries(header.map((name, i) => [name, row[i] ?? ""])))
}

export const readCsv = (url: URL) => parseCsv(readFileSync(url, "utf8"))

/** Unquoted CSV. Null and undefined are empty fields */
export const toCsv = (header: string[], rows: (string | number | null | undefined)[][]) =>
  [header, ...rows].map((row) => row.map((value) => value ?? "").join(",")).join("\n") + "\n"

/** Writes a file, making its folder first */
export function writeText(url: URL, text: string) {
  mkdirSync(new URL(".", url), { recursive: true })
  writeFileSync(url, text)
}

/** Indented by default. Compact for fetched data */
export const writeJson = (url: URL, data: unknown, { compact = false } = {}) =>
  writeText(url, JSON.stringify(data, null, compact ? undefined : 2) + "\n")

export interface Source {
  name: string
  url: string
}

/** sources.yaml for a www entry */
export const writeSources = (url: URL, sources: Source[]) =>
  writeText(
    url,
    "sources:\n" +
      sources
        .map(({ name, url }) => `  - name: ${JSON.stringify(name)}\n    url: ${url}\n`)
        .join("")
  )

/** fetch, throwing on an error status */
export async function fetchOk(url: string, init: RequestInit = {}) {
  const response = await fetch(url, {
    ...init,
    headers: { "user-agent": USER_AGENT, ...init.headers },
  })
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`)
  return response
}

export interface Thumbnail {
  file: string
  width: number
  height: number
  inset: number
}

/** Raster options by format: WebP lossless on a transparent background, PNG on white */
const RASTER: Record<string, string[]> = {
  webp: ["-background", "none", "svg:-", "-define", "webp:lossless=true"],
  png: ["-background", "white", "svg:-", "-depth", "8", "-define", "png:exclude-chunks=date,time"],
}

/** SVG as drawn. WebP and PNG through ImageMagick, with no timestamp so reruns match */
export function renderThumbnails(
  dir: URL,
  thumbnails: Thumbnail[],
  draw: (t: Thumbnail) => string
) {
  mkdirSync(dir, { recursive: true })
  for (const thumbnail of thumbnails) {
    const out = new URL(thumbnail.file, dir)
    const svg = draw(thumbnail)
    const format = thumbnail.file.split(".").at(-1)!
    if (format === "svg") writeFileSync(out, svg + "\n")
    else if (RASTER[format])
      execFileSync("magick", [...RASTER[format], fileURLToPath(out)], { input: svg })
    else throw new Error(`Cannot render ${thumbnail.file}: use .svg, .webp or .png`)
  }
}
