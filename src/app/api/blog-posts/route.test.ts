import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { POST } from "./route"

const SECRET = "blog-secret"
const post = {
  title: "New post",
  description: "Desc.",
  content: "## Hi\n\nThere.",
}

function request(body: unknown, auth: string | null = `Bearer ${SECRET}`) {
  return new Request("http://localhost/api/blog-posts", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: auth ? { authorization: auth } : {},
  })
}

const fetchMock = vi.fn()

function githubOk(existing: string[] = []) {
  fetchMock.mockImplementation(async (url: string, init?: RequestInit) => {
    const method = init?.method ?? "GET"
    if (url.endsWith("/git/ref/heads/main")) {
      return Response.json({ object: { sha: "abc" } })
    }
    if (url.includes("/git/trees/")) {
      return Response.json({
        truncated: false,
        tree: existing.map((path) => ({ path, type: "blob" })),
      })
    }
    if (url.endsWith("/git/refs") && method === "POST") {
      return Response.json({}, { status: 201 })
    }
    if (url.includes("/contents/") && method === "PUT") {
      return Response.json({}, { status: 201 })
    }
    if (url.endsWith("/pulls") && method === "POST") {
      return Response.json(
        { html_url: "https://github.com/dnachavez/dnachavez.dev/pull/99" },
        { status: 201 }
      )
    }
    return new Response(null, { status: 500 })
  })
}

beforeEach(() => {
  vi.stubEnv("BLOG_SUBMISSION_SECRET", SECRET)
  vi.stubEnv("BLOG_SUBMISSION_GITHUB_TOKEN", "github_pat_test")
  vi.stubEnv("BLOG_SUBMISSION_GITHUB_REPO", "owner/blog-repo")
  fetchMock.mockReset()
  vi.stubGlobal("fetch", fetchMock)
  vi.spyOn(console, "error").mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("POST /api/blog-posts", () => {
  it("is 404 when unconfigured", async () => {
    vi.stubEnv("BLOG_SUBMISSION_GITHUB_TOKEN", "")
    expect((await POST(request(post))).status).toBe(404)
  })

  it.each([
    ["unset", ""],
    ["malformed", "owner/../x/y"],
  ])("is 404 when the repo is %s", async (_, repo) => {
    vi.stubEnv("BLOG_SUBMISSION_GITHUB_REPO", repo)
    expect((await POST(request(post))).status).toBe(404)
  })

  it.each([null, "Bearer wrong", SECRET])("rejects auth %s", async (auth) => {
    expect((await POST(request(post, auth))).status).toBe(401)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("rejects invalid payloads with field issues", async () => {
    const response = await POST(request({ ...post, slug: "../x" }))
    expect(response.status).toBe(400)
    const { issues } = (await response.json()) as {
      issues: { field: string }[]
    }
    expect(issues[0].field).toBe("slug")
  })

  it("rejects non-JSON", async () => {
    expect((await POST(request("{"))).status).toBe(400)
  })

  it("opens a pull request with the post file", async () => {
    githubOk()
    const response = await POST(request(post))

    expect(response.status).toBe(201)
    expect(await response.json()).toEqual({
      pullRequestUrl: "https://github.com/dnachavez/dnachavez.dev/pull/99",
      branch: "blog/new-post",
      slug: "new-post",
      previewPath: "/blog/new-post",
    })

    expect(
      fetchMock.mock.calls.every(([url]) =>
        String(url).startsWith("https://api.github.com/repos/owner/blog-repo/")
      )
    ).toBe(true)

    const put = fetchMock.mock.calls.find(([, init]) => init?.method === "PUT")!
    expect(put[0]).toContain(
      "/contents/src/features/doc/content/blog/new-post.mdx"
    )
    const body = JSON.parse(put[1].body) as { branch: string; content: string }
    expect(body.branch).toBe("blog/new-post")
    expect(Buffer.from(body.content, "base64").toString()).toContain(
      "title: New post"
    )
  })

  it("is 409 when the slug exists in any topic folder", async () => {
    githubOk(["voice-ai/new-post.mdx"])
    expect((await POST(request(post))).status).toBe(409)
    expect(
      fetchMock.mock.calls.some(([, init]) => init?.method === "PUT")
    ).toBe(false)
  })

  it("is 409 when the branch already exists", async () => {
    githubOk()
    const base = fetchMock.getMockImplementation()!
    fetchMock.mockImplementation(async (url: string, init?: RequestInit) =>
      url.endsWith("/git/refs")
        ? new Response(null, { status: 422 })
        : base(url, init)
    )
    expect((await POST(request(post))).status).toBe(409)
  })

  it("is 502 when GitHub fails", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 503 }))
    const response = await POST(request(post))
    expect(response.status).toBe(502)
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
      "github_pat_test"
    )
  })
})
