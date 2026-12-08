import { describe, expect, it } from "vitest"
import { place } from "./tooltip.ts"

const VIEWPORT = { width: 1000, height: 800 }
const TIP = { width: 200, height: 100 }

describe("place", () => {
  it("sits below and right of the point", () => {
    expect(place(100, 100, TIP, VIEWPORT)).toEqual({ left: 112, top: 112 })
  })

  it("flips left near the right edge", () => {
    expect(place(900, 100, TIP, VIEWPORT).left).toBe(688)
  })

  it("flips above near the bottom edge", () => {
    expect(place(100, 750, TIP, VIEWPORT).top).toBe(638)
  })

  it("centres across a narrow viewport", () => {
    expect(place(30, 100, TIP, { width: 390, height: 800 }).left).toBe(95)
  })

  it("stays inside a viewport narrower than the tip", () => {
    expect(place(30, 100, TIP, { width: 180, height: 800 }).left).toBe(8)
  })

  it("rounds to whole pixels", () => {
    expect(place(100.453, 100.6, TIP, VIEWPORT)).toEqual({ left: 112, top: 113 })
  })
})
