import { describe, expect, it } from "vitest"
import { uid } from "./controls.ts"

describe("uid", () => {
  it("never repeats", () => {
    const a = uid("sort")
    const b = uid("sort")
    expect(a).toMatch(/^vz-sort-\d+$/)
    expect(b).not.toBe(a)
  })
})
