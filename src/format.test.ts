import { describe, expect, it } from "vitest"
import { millions, ordinal, pct, pounds } from "./format.ts"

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

describe("pct", () => {
  it("rounds to one decimal", () => {
    expect(pct(0.12345)).toBe("12.3%")
    expect(pct(1)).toBe("100.0%")
  })

  it("takes other precisions", () => {
    expect(pct(0.12345, 2)).toBe("12.35%")
  })
})

describe("ordinal", () => {
  it("adds the right suffix", () => {
    expect([1, 2, 3, 4, 11, 12, 13, 21, 22, 101, 111].map(ordinal)).toEqual([
      "1st",
      "2nd",
      "3rd",
      "4th",
      "11th",
      "12th",
      "13th",
      "21st",
      "22nd",
      "101st",
      "111th",
    ])
  })
})
