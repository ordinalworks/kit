import { describe, expect, it } from "vitest"
import { millions, pounds } from "./format.ts"

describe("pounds", () => {
  it("rounds to whole pounds with separators", () => {
    expect(pounds(225_000.4)).toBe("£225,000")
  })

  it("uses a minus sign", () => {
    expect(pounds(-1234.5)).toBe("−£1,235")
  })
})

describe("millions", () => {
  it("shows billions to one decimal", () => {
    expect(millions(118_420)).toBe("£118.4bn")
  })

  it("drops a trailing .0", () => {
    expect(millions(12_000)).toBe("£12bn")
  })

  it("keeps a trailing .0 when aligned", () => {
    expect(millions(12_000, { aligned: true })).toBe("£12.0bn")
  })

  it("shows whole millions below a billion", () => {
    expect(millions(949.6)).toBe("£950m")
  })

  it("shows one decimal below £10m", () => {
    expect(millions(7.24)).toBe("£7.2m")
  })

  it("uses a minus sign", () => {
    expect(millions(-2_500)).toBe("−£2.5bn")
  })
})
