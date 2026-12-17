import { Suspense } from "react"

import { GITHUB_USERNAME } from "@/config/site"
import { ExternalLink } from "@/components/index-list"
import { ContributionSkyline } from "@/components/scenes/contribution-skyline"
import { getGitHubActivity } from "@/features/portfolio/data/github-contributions"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { Panel, PanelContent, PanelHeader, PanelTitle } from "../panel"

export function GitHubContributions() {
  return (
    <Suspense fallback={<div className="h-[340px]" aria-hidden />}>
      <GitHubSkyline />
    </Suspense>
  )
}

async function GitHubSkyline() {
  const activity = await getGitHubActivity()
  if (!activity) return null

  return (
    <Panel id="github">
      <PanelHeader className="flex items-baseline justify-between gap-[3ch]">
        <PanelTitle>
          GitHub
          <span className="sr-only">
            : how active is {USER.displayName} on GitHub?
          </span>
        </PanelTitle>
        <ExternalLink
          href={SOCIAL.github.href}
          className="faint-link plate text-sm"
        >
          {GITHUB_USERNAME} <span aria-hidden>↗</span>
        </ExternalLink>
      </PanelHeader>

      <PanelContent>
        <ContributionSkyline activity={activity} />
      </PanelContent>
    </Panel>
  )
}
