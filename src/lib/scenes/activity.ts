// Adapted from https://github.com/BartoszJarocki/jarocki.me
// Copyright (c) 2022 Bartosz Jarocki, MIT License

export type ContributionDay = { date: string; count: number }
export type WeekTotal = { start: string; total: number }
export type Activity = {
  /** ISO days, consecutive, oldest first */
  dates: string[]
  /** one per date */
  contributions: number[]
  /** per date by UTC merge day; null without a working GITHUB_TOKEN */
  pullRequests: { merged: number[]; additions: number[] } | null
}

function sundayOf(date: string) {
  const day = new Date(`${date}T00:00:00Z`)
  day.setUTCDate(day.getUTCDate() - day.getUTCDay())
  return day.toISOString().slice(0, 10)
}

export function weeklyTotals(dates: string[], values: number[]): WeekTotal[] {
  const weeks: WeekTotal[] = []
  dates.forEach((date, i) => {
    const start = sundayOf(date)
    const week = weeks.at(-1)
    if (week?.start === start) week.total += values[i]
    else weeks.push({ start, total: values[i] })
  })
  return weeks
}

/**
 * The scene lays days out one per column slot, so a gap would shift every
 * later day into the wrong week.
 */
export function toConsecutiveDays(days: ContributionDay[]): ContributionDay[] {
  const counts = new Map(days.map((day) => [day.date, day.count]))
  const sorted = days.map((day) => day.date).sort()
  if (sorted.length === 0) return []

  const result: ContributionDay[] = []
  const cursor = new Date(`${sorted[0]}T00:00:00Z`)
  const end = sorted.at(-1)!
  for (;;) {
    const date = cursor.toISOString().slice(0, 10)
    result.push({ date, count: counts.get(date) ?? 0 })
    if (date >= end) break
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return result
}

const mergedSearch = `query ($q: String!, $after: String) {
  search(type: ISSUE, first: 100, after: $after, query: $q) {
    issueCount
    pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest { mergedAt additions } }
  }
}`

type MergedPullRequest = { mergedAt: string; additions: number }
type MergedSearch = {
  data?: {
    search: {
      issueCount: number
      pageInfo: { hasNextPage: boolean; endCursor: string | null }
      nodes: MergedPullRequest[]
    }
  }
  errors?: { message: string }[]
}

/**
 * A page of 100 PRs with their additions can take GitHub over 5 seconds, and
 * a search stops at 1,000 results. Windows that each hold about a 24th of the
 * contributions keep every search to about one fast page.
 */
export function searchWindows(days: ContributionDay[]) {
  const share = days.reduce((sum, day) => sum + day.count, 0) / 24
  const windows: [string, string][] = []
  let filled = Infinity
  for (const { date, count } of days) {
    if (filled + count > share) {
      windows.push([date, date])
      filled = 0
    } else windows[windows.length - 1][1] = date
    filled += count
  }
  return windows
}

async function searchMerged(
  user: string,
  [from, to]: [string, string],
  token: string,
  signal: AbortSignal
) {
  const pullRequests: MergedPullRequest[] = []
  let after: string | null = null
  do {
    const response: Response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: mergedSearch,
        variables: {
          q: `author:${user} is:pr is:merged merged:${from}..${to}`,
          after,
        },
      }),
      signal,
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const { data, errors } = (await response.json()) as MergedSearch
    if (errors?.length || !data)
      throw new Error(errors?.[0]?.message ?? "no data")
    const { issueCount, pageInfo, nodes } = data.search
    if (issueCount > 1000)
      throw new Error(`${issueCount} results for ${from}..${to}`)
    pullRequests.push(...nodes)
    after = pageInfo.hasNextPage ? pageInfo.endCursor : null
  } while (after)
  return pullRequests
}

export async function fetchPullRequests(
  user: string,
  days: ContributionDay[],
  token: string | undefined
): Promise<Activity["pullRequests"]> {
  if (!token) return null
  try {
    const signal = AbortSignal.timeout(10_000)
    const windows = await Promise.all(
      searchWindows(days).map((window) =>
        searchMerged(user, window, token, signal)
      )
    )
    const index = new Map(days.map((day, i) => [day.date, i]))
    const merged = days.map(() => 0)
    const additions = days.map(() => 0)
    for (const { mergedAt, additions: added } of windows.flat()) {
      const i = index.get(mergedAt.slice(0, 10))
      if (i === undefined) continue
      merged[i] += 1
      additions[i] += added
    }
    return { merged, additions }
  } catch (error) {
    console.error(`github activity: no merged PR stats: ${error}`)
    return null
  }
}
