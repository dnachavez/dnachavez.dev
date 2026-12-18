import { describe, expect, it } from "vitest"

import { searchWindows, toConsecutiveDays, weeklyTotals } from "./activity"
import { activityStats, LEVELS } from "./activity-stats"

describe("toConsecutiveDays", () => {
  it("sorts and fills missing days with zero", () => {
    expect(
      toConsecutiveDays([
        { date: "2026-01-03", count: 2 },
        { date: "2026-01-01", count: 1 },
      ])
    ).toEqual([
      { date: "2026-01-01", count: 1 },
      { date: "2026-01-02", count: 0 },
      { date: "2026-01-03", count: 2 },
    ])
  })

  it("crosses month and year boundaries", () => {
    const days = toConsecutiveDays([
      { date: "2025-12-31", count: 1 },
      { date: "2026-01-01", count: 1 },
    ])
    expect(days.map((day) => day.date)).toEqual(["2025-12-31", "2026-01-01"])
  })

  it("returns nothing for no days", () => {
    expect(toConsecutiveDays([])).toEqual([])
  })
})

describe("weeklyTotals", () => {
  it("groups days into Sunday-started weeks", () => {
    // 2026-01-03 is a Saturday, 2026-01-04 a Sunday.
    expect(
      weeklyTotals(["2026-01-03", "2026-01-04", "2026-01-05"], [1, 2, 3])
    ).toEqual([
      { start: "2025-12-28", total: 1 },
      { start: "2026-01-04", total: 5 },
    ])
  })
})

describe("searchWindows", () => {
  it("covers every day exactly once, in order", () => {
    const days = Array.from({ length: 30 }, (_, i) => ({
      date: `2026-01-${String(i + 1).padStart(2, "0")}`,
      count: i % 3,
    }))
    const windows = searchWindows(days)
    expect(windows[0][0]).toBe("2026-01-01")
    expect(windows.at(-1)![1]).toBe("2026-01-30")
    for (let i = 1; i < windows.length; i++) {
      expect(windows[i][0] > windows[i - 1][1]).toBe(true)
    }
  })
})

describe("activityStats", () => {
  it("offers only contributions without pull request data", () => {
    const stats = activityStats({
      dates: ["2026-01-01", "2026-01-02"],
      contributions: [0, 4],
      pullRequests: null,
    })
    expect(stats.map((stat) => stat.label)).toEqual(["contributions"])
    expect(stats[0].heights).toEqual([0, LEVELS])
    expect(stats[0].total).toBe("4 contributions")
  })
})
