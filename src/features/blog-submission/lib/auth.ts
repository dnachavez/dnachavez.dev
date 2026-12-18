import { createHash, timingSafeEqual } from "node:crypto"

import type { GitHubTarget } from "./github"

const REPO_PATTERN = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/

export type BlogSubmissionConfig = { secret: string; github: GitHubTarget }

export function readConfig(): BlogSubmissionConfig | null {
  const secret = process.env.BLOG_SUBMISSION_SECRET
  const token = process.env.BLOG_SUBMISSION_GITHUB_TOKEN
  const repo = process.env.BLOG_SUBMISSION_GITHUB_REPO
  if (!secret || !token || !repo || !REPO_PATTERN.test(repo)) return null
  return { secret, github: { token, repo } }
}

/** Hashing first gives equal-length buffers, so the length leaks nothing either. */
export function secretMatches(
  candidate: string | null | undefined,
  secret: string
) {
  if (!candidate) return false
  const digest = (value: string) => createHash("sha256").update(value).digest()
  return timingSafeEqual(digest(candidate), digest(secret))
}

export function bearerToken(request: Request) {
  const header = request.headers.get("authorization")
  const match = header?.match(/^Bearer\s+(.+)$/i)
  return match ? match[1].trim() : null
}
