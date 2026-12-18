import { createHash, timingSafeEqual } from "node:crypto"

export type BlogSubmissionConfig = {
  secret: string
  githubToken: string
  mcpPathToken?: string
}

export function readConfig(): BlogSubmissionConfig | null {
  const secret = process.env.BLOG_SUBMISSION_SECRET
  const githubToken = process.env.BLOG_SUBMISSION_GITHUB_TOKEN
  if (!secret || !githubToken) return null
  return {
    secret,
    githubToken,
    mcpPathToken: process.env.BLOG_SUBMISSION_MCP_PATH_TOKEN || undefined,
  }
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
