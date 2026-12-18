import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js"

import {
  bearerToken,
  readConfig,
  secretMatches,
} from "@/features/blog-submission/lib/auth"
import { postInputShape } from "@/features/blog-submission/lib/post"
import { submitBlogPost } from "@/features/blog-submission/lib/submit"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type Context = { params: Promise<{ secret?: string[] }> }

function createServer(githubToken: string) {
  const server = new McpServer({ name: "dnachavez-blog", version: "1.0.0" })

  server.registerTool(
    "submit_blog_post",
    {
      title: "Submit blog post",
      description:
        "Submit a new post to dnachavez.dev. Opens a pull request for the owner to review; nothing is published until it is merged. Returns the pull request URL.",
      inputSchema: postInputShape,
    },
    async (input) => {
      const outcome = await submitBlogPost(githubToken, input)
      return {
        content: [{ type: "text", text: JSON.stringify(outcome.body) }],
        isError: outcome.status !== 201,
      }
    }
  )

  return server
}

/**
 * A ChatGPT plugin may offer only OAuth or no auth, so the server also accepts
 * /api/mcp/<token>. That token is its own env var: a URL ends up in logs and
 * history, and the REST secret should never be one.
 */
async function handle(request: Request, context: Context) {
  const config = readConfig()
  if (!config) return new Response(null, { status: 404 })

  const segments = (await context.params).secret ?? []
  if (segments.length > 1) return new Response(null, { status: 404 })

  const authorized =
    segments.length === 1
      ? !!config.mcpPathToken && secretMatches(segments[0], config.mcpPathToken)
      : secretMatches(bearerToken(request), config.secret)
  if (!authorized) return new Response(null, { status: 401 })

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  })
  await createServer(config.githubToken).connect(transport)
  return transport.handleRequest(request)
}

export { handle as DELETE, handle as GET, handle as POST }
