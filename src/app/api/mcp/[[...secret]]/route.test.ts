import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { POST } from "./route"

const SECRET = "blog-secret"
const PATH_TOKEN = "path-token"

function rpc(
  method: string,
  params: unknown,
  { segments, auth }: { segments?: string[]; auth?: string } = {}
) {
  const request = new Request("http://localhost/api/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-06-18",
      ...(auth ? { authorization: auth } : {}),
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  })
  return POST(request, { params: Promise.resolve({ secret: segments }) })
}

type RpcResult = {
  result: {
    tools: { name: string }[]
    isError?: boolean
    content: { text: string }[]
  }
}

const fetchMock = vi.fn()

beforeEach(() => {
  vi.stubEnv("BLOG_SUBMISSION_SECRET", SECRET)
  vi.stubEnv("BLOG_SUBMISSION_GITHUB_TOKEN", "github_pat_test")
  vi.stubEnv("BLOG_SUBMISSION_MCP_PATH_TOKEN", PATH_TOKEN)
  fetchMock.mockReset().mockResolvedValue(new Response(null, { status: 503 }))
  vi.stubGlobal("fetch", fetchMock)
  vi.spyOn(console, "error").mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("/api/mcp", () => {
  it("is 404 when unconfigured", async () => {
    vi.stubEnv("BLOG_SUBMISSION_SECRET", "")
    expect((await rpc("tools/list", {}, { segments: [SECRET] })).status).toBe(
      404
    )
  })

  it("rejects a wrong secret", async () => {
    expect((await rpc("tools/list", {}, { segments: ["nope"] })).status).toBe(
      401
    )
    expect((await rpc("tools/list", {})).status).toBe(401)
  })

  it("never accepts the REST secret in the path", async () => {
    expect((await rpc("tools/list", {}, { segments: [SECRET] })).status).toBe(
      401
    )
  })

  it("rejects path auth when no path token is configured", async () => {
    vi.stubEnv("BLOG_SUBMISSION_MCP_PATH_TOKEN", "")
    expect(
      (await rpc("tools/list", {}, { segments: [PATH_TOKEN] })).status
    ).toBe(401)
  })

  it("lists the tool with the path token", async () => {
    const response = await rpc("tools/list", {}, { segments: [PATH_TOKEN] })
    expect(response.status).toBe(200)
    const { result } = (await response.json()) as RpcResult
    expect(result.tools.map((tool) => tool.name)).toEqual(["submit_blog_post"])
  })

  it("calls the tool with a bearer token and reports GitHub failure", async () => {
    const response = await rpc(
      "tools/call",
      {
        name: "submit_blog_post",
        arguments: { title: "Hi", description: "D.", content: "Body" },
      },
      { auth: `Bearer ${SECRET}` }
    )
    const { result } = (await response.json()) as RpcResult
    expect(result.isError).toBe(true)
    expect(result.content[0].text).toContain("GitHub read main failed")
  })
})
