import { mkdtempSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { describe, expect, it } from "vitest"
import { parseCsv, toCsv, writeJson, writeSources } from "./data.ts"

const scratch = () => pathToFileURL(mkdtempSync(join(tmpdir(), "kit-")) + "/")

describe("parseCsv", () => {
  it("reads rows by header", () => {
    expect(parseCsv("a,b\n1,2\n3,4\n")).toEqual([
      { a: "1", b: "2" },
      { a: "3", b: "4" },
    ])
  })

  it("handles quoted commas, quotes and newlines", () => {
    expect(parseCsv('a,b\n"x, y","say ""hi""\nthere"\n')).toEqual([
      { a: "x, y", b: 'say "hi"\nthere' },
    ])
  })

  it("ignores carriage returns", () => {
    expect(parseCsv("a,b\r\n1,2")).toEqual([{ a: "1", b: "2" }])
  })
})

describe("toCsv", () => {
  it("leaves empty fields for null", () => {
    expect(toCsv(["a", "b"], [[1, null]])).toBe("a,b\n1,\n")
  })
})

describe("writeJson", () => {
  it("makes the folder and indents by default", () => {
    const url = new URL("deep/x.json", scratch())
    writeJson(url, { a: 1 })
    expect(readFileSync(url, "utf8")).toBe('{\n  "a": 1\n}\n')
  })

  it("writes compact JSON when asked", () => {
    const url = new URL("x.json", scratch())
    writeJson(url, { a: [1, 2] }, { compact: true })
    expect(readFileSync(url, "utf8")).toBe('{"a":[1,2]}\n')
  })
})

describe("writeSources", () => {
  it("writes quoted names", () => {
    const url = new URL("sources.yaml", scratch())
    writeSources(url, [{ name: 'A "B"', url: "https://example.com" }])
    expect(readFileSync(url, "utf8")).toBe(
      'sources:\n  - name: "A \\"B\\""\n    url: https://example.com\n'
    )
  })
})
