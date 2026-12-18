import {
  bearerToken,
  readConfig,
  secretMatches,
} from "@/features/blog-submission/lib/auth"
import {
  formatIssues,
  postInputSchema,
} from "@/features/blog-submission/lib/post"
import { submitBlogPost } from "@/features/blog-submission/lib/submit"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function POST(request: Request) {
  const config = readConfig()
  /** Unconfigured means off, and an endpoint that is off says nothing about itself. */
  if (!config) return new Response(null, { status: 404 })

  if (!secretMatches(bearerToken(request), config.secret)) {
    return new Response(null, { status: 401 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "body must be JSON" }, { status: 400 })
  }

  const parsed = postInputSchema.safeParse(payload)
  if (!parsed.success) {
    return Response.json(
      { error: "invalid post", issues: formatIssues(parsed.error) },
      { status: 400 }
    )
  }

  const outcome = await submitBlogPost(config.githubToken, parsed.data)
  return Response.json(outcome.body, { status: outcome.status })
}
