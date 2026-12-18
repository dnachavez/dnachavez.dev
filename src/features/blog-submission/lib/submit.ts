import type { GitHubTarget } from "./github"
import { submitPost } from "./github"
import type { PostInput } from "./post"
import { preparePost } from "./post"

export type SubmissionOutcome =
  | {
      status: 201
      body: {
        pullRequestUrl: string
        branch: string
        slug: string
        previewPath: string
      }
    }
  | { status: 400 | 409 | 502; body: { error: string } }

export async function submitBlogPost(
  target: GitHubTarget,
  input: PostInput
): Promise<SubmissionOutcome> {
  const post = await preparePost(input)
  if ("error" in post) return { status: 400, body: { error: post.error } }

  const result = await submitPost(target, post)

  if (result.status === "conflict") {
    return { status: 409, body: { error: result.reason } }
  }
  if (result.status === "failed") {
    console.error("[blog-submission] github call failed", {
      slug: post.slug,
      step: result.step,
      status: result.httpStatus,
    })
    return { status: 502, body: { error: `GitHub ${result.step} failed` } }
  }

  return {
    status: 201,
    body: {
      pullRequestUrl: result.pullRequestUrl,
      branch: result.branch,
      slug: post.slug,
      previewPath: `/blog/${post.slug}`,
    },
  }
}
