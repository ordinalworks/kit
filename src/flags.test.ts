import { describe, expect, it } from "vitest"
import { flagUrl } from "./flags.ts"

describe("flagUrl", () => {
  it("points at the shared assets, in lower case", () => {
    expect(flagUrl("GB")).toBe("https://ordinal.works/assets/flags/64/gb.webp")
  })

  it("takes a width", () => {
    expect(flagUrl("gb", 32)).toBe("https://ordinal.works/assets/flags/32/gb.webp")
  })
})
