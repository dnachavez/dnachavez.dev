import type { PreparedPost } from "./post"
import { BLOG_CONTENT_DIR } from "./post"

const BASE_BRANCH = "main"

/** `repo` is `owner/name`, validated where the config is read. */
export type GitHubTarget = { token: string; repo: string }

export type SubmitResult =
  | { status: "created"; pullRequestUrl: string; branch: string }
  | { status: "conflict"; reason: string }
  | { status: "failed"; step: string; httpStatus: number }

class GitHubError extends Error {
  constructor(
    readonly step: string,
    readonly httpStatus: number
  ) {
    super(`${step} failed with ${httpStatus}`)
  }
}

async function github(
  { token, repo }: GitHubTarget,
  step: string,
  path: string,
  init: { method?: string; body?: unknown } = {}
) {
  const response = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  })
  return { step, response }
}

async function json<T>(call: Promise<{ step: string; response: Response }>) {
  const { step, response } = await call
  if (!response.ok) throw new GitHubError(step, response.status)
  return (await response.json()) as T
}

/**
 * Every .mdx basename under the blog folder, topic subfolders included: the
 * build rejects duplicate slugs across folders, so checking only the target
 * path would let a submission break the whole site.
 */
async function existingSlugs(target: GitHubTarget, commitSha: string) {
  const { step, response } = await github(
    target,
    "list posts",
    `/git/trees/${commitSha}:${BLOG_CONTENT_DIR}?recursive=1`
  )
  if (response.status === 404) return new Set<string>()
  if (!response.ok) throw new GitHubError(step, response.status)

  const tree = (await response.json()) as {
    truncated: boolean
    tree: { path: string; type: string }[]
  }
  if (tree.truncated) throw new GitHubError("list posts (truncated)", 502)

  return new Set(
    tree.tree
      .filter((entry) => entry.type === "blob" && entry.path.endsWith(".mdx"))
      .map((entry) =>
        entry.path
          .split("/")
          .pop()!
          .replace(/\.mdx$/, "")
      )
  )
}

export async function submitPost(
  target: GitHubTarget,
  post: PreparedPost
): Promise<SubmitResult> {
  const branch = `blog/${post.slug}`

  try {
    const ref = await json<{ object: { sha: string } }>(
      github(target, "read main", `/git/ref/heads/${BASE_BRANCH}`)
    )
    const baseSha = ref.object.sha

    if ((await existingSlugs(target, baseSha)).has(post.slug)) {
      return {
        status: "conflict",
        reason: `a post with slug "${post.slug}" already exists`,
      }
    }

    const created = await github(target, "create branch", "/git/refs", {
      method: "POST",
      body: { ref: `refs/heads/${branch}`, sha: baseSha },
    })
    /** GitHub answers 422 when the ref exists: an earlier submission is open. */
    if (created.response.status === 422) {
      return {
        status: "conflict",
        reason: `branch "${branch}" already exists; merge or close its pull request first`,
      }
    }
    if (!created.response.ok) {
      throw new GitHubError(created.step, created.response.status)
    }

    await json(
      github(target, "write post", `/contents/${post.path}`, {
        method: "PUT",
        body: {
          message: `feat(blog): add "${post.title}" post`,
          content: Buffer.from(post.file, "utf8").toString("base64"),
          branch,
        },
      })
    )

    const pull = await json<{ html_url: string }>(
      github(target, "open pull request", "/pulls", {
        method: "POST",
        body: {
          title: `feat(blog): add "${post.title}" post`,
          head: branch,
          base: BASE_BRANCH,
          body: `Adds \`${post.path}\`, submitted through the blog submission endpoint.\n\nCheck the Vercel preview at \`/blog/${post.slug}\` before merging.`,
        },
      })
    )

    return { status: "created", pullRequestUrl: pull.html_url, branch }
  } catch (error) {
    if (error instanceof GitHubError) {
      return {
        status: "failed",
        step: error.step,
        httpStatus: error.httpStatus,
      }
    }
    throw error
  }
}
