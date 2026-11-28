import { describe, expect, it } from "vitest"
import { flagUrl } from "./flags.ts"

describe("flagUrl", () => {
  it("points at the shared assets, in lower case", () => {
    expect(flagUrl("GB")).toBe("https://ordinal.works/assets/flags/gb.svg")
  })
})
