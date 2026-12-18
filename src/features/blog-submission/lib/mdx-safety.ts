import remarkGfm from "remark-gfm"
import remarkMdx from "remark-mdx"
import remarkParse from "remark-parse"
import { unified } from "unified"
import { visit } from "unist-util-visit"

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm)

/**
 * Checked on the parsed tree, as the site's MDX pipeline sees it, because the
 * raw text can hide a fence's meta behind entities, escapes or nesting.
 * Returns a reason when the body would do more than render.
 */
export function findUnsafeMdx(content: string): string | null {
  let tree
  try {
    tree = parser.runSync(parser.parse(content))
  } catch (error) {
    return `is not valid MDX: ${(error as Error).message}`
  }

  let reason: string | null = null
  visit(tree, (node) => {
    if (reason) return false
    if (node.type === "mdxjsEsm") {
      reason = "must not contain import or export statements"
    } else if (
      node.type === "mdxFlowExpression" ||
      node.type === "mdxTextExpression" ||
      hasExpressionAttribute(node)
    ) {
      /** next-mdx-remote strips these today (blockJS); refuse rather than rely on it. */
      reason = "must not contain {expressions}; escape literal braces as \\{"
    } else if (
      node.type === "code" &&
      /** remark-code-import reads these from disk at build time. */
      /(^|\s)file=/.test((node as { meta?: string | null }).meta ?? "")
    ) {
      reason = "code fences must not use file="
    }
  })
  return reason
}

type MaybeJsxNode = {
  type: string
  attributes?: { type: string; value?: unknown }[]
}

function hasExpressionAttribute(node: MaybeJsxNode) {
  if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") {
    return false
  }
  return (node.attributes ?? []).some(
    (attribute) =>
      attribute.type === "mdxJsxExpressionAttribute" ||
      (typeof attribute.value === "object" && attribute.value !== null)
  )
}
