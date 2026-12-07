import { describe, expect, it } from "vitest"
import { options, uid } from "./controls.ts"

describe("uid", () => {
  it("never repeats", () => {
    const a = uid("sort")
    const b = uid("sort")
    expect(a).toMatch(/^vz-sort-\d+$/)
    expect(b).not.toBe(a)
  })
})

describe("options", () => {
  it("makes option tags in order", () => {
    expect(options({ from: "Bug introduced", to: "Made public" })).toBe(
      '<option value="from">Bug introduced</option><option value="to">Made public</option>'
    )
  })
})
