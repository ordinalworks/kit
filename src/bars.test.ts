import { describe, expect, it } from "vitest"
import { bars } from "./bars.ts"

const LIST = [
  { label: "A", value: 2000, parts: [{ value: 2000, colour: "rose-500" }] },
  {
    label: "B",
    value: 500,
    parts: [
      { value: 400, colour: "rose-500" },
      { value: 100, colour: "amber-400" },
    ],
  },
]

describe("bars", () => {
  it("sizes bars against the largest", () => {
    expect(bars("T", LIST).bars.map((bar) => bar.size)).toEqual([1, 0.25])
  })

  it("sizes parts against their bar", () => {
    expect(bars("T", LIST).bars[1].parts.map((part) => part.size)).toEqual([0.8, 0.2])
  })

  it("formats values as £m by default", () => {
    expect(bars("T", LIST).bars.map((bar) => bar.value)).toEqual(["£2bn", "£500m"])
  })

  it("takes a formatter", () => {
    expect(bars("T", LIST, { format: String }).bars[0].value).toBe("2000")
  })

  it("draws losses as empty bars with one full part", () => {
    const [loss] = bars("T", [
      { label: "C", value: -50, parts: [{ value: -50, colour: "stone-400" }] },
      ...LIST,
    ]).bars
    expect([loss.size, loss.parts[0].size]).toEqual([0, 1])
  })

  it("adds a key only when given", () => {
    expect(bars("T", LIST)).not.toHaveProperty("key")
    expect(bars("T", LIST, { key: [{ label: "K", colour: "rose-500" }] }).key).toHaveLength(1)
  })
})
