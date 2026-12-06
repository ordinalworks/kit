import { describe, expect, it } from "vitest"
import { alpha2, flagUrl } from "./flags.ts"

describe("flagUrl", () => {
  it("points at the shared assets, in lower case", () => {
    expect(flagUrl("GB")).toBe("https://ordinal.works/assets/flags/64/gb.webp")
  })

  it("takes a width", () => {
    expect(flagUrl("gb", 32)).toBe("https://ordinal.works/assets/flags/32/gb.webp")
  })
})

describe("alpha2", () => {
  it("maps three-letter ISO codes", () => {
    expect(alpha2("GBR")).toBe("gb")
    expect(alpha2("prk")).toBe("kp")
    expect(alpha2("XKX")).toBe("xk")
  })

  it("is undefined for unknown codes", () => {
    expect(alpha2("OWID_WRL")).toBeUndefined()
  })
})
