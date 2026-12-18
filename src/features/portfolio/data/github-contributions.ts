import "server-only"

import { unstable_cache } from "next/cache"

import { GITHUB_USERNAME } from "@/config/site"
import {
  fetchPullRequests,
  toConsecutiveDays,
  type Activity as SkylineActivity,
} from "@/lib/scenes/activity"

type GitHubContributionsResponse = {
  contributions: { date: string; count: number; level: number }[]
}

export const getGitHubContributions = unstable_cache(
  async () => {
    const res = await fetch(
      `${process.env.GITHUB_CONTRIBUTIONS_API_URL || "https://github-contributions-api.jogruber.de"}/v4/${GITHUB_USERNAME}?y=last`
    )
    const data = (await res.json()) as GitHubContributionsResponse
    return data.contributions
  },
  ["github-contributions"],
  { revalidate: 86400 } // Cache for 1 day (86400 seconds)
)

/**
 * Past-year activity shaped for the contribution skyline. Null when the
 * contributions API fails or returns less than most of a year, so the section
 * hides rather than drawing a stunted city.
 */
export const getGitHubActivity = unstable_cache(
  async (): Promise<SkylineActivity | null> => {
    try {
      const days = toConsecutiveDays(await getGitHubContributions())
      if (days.length < 300) return null
      return {
        dates: days.map((day) => day.date),
        contributions: days.map((day) => day.count),
        pullRequests: await fetchPullRequests(
          GITHUB_USERNAME,
          days,
          process.env.GITHUB_API_TOKEN
        ),
      }
    } catch (error) {
      console.error(`github activity: ${error}`)
      return null
    }
  },
  ["github-activity"],
  { revalidate: 86400 }
)
