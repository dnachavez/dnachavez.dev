import matter from "gray-matter"
import * as markdownPlugin from "prettier/plugins/markdown"
import * as yamlPlugin from "prettier/plugins/yaml"
import { format } from "prettier/standalone"
import { z } from "zod"

import { findUnsafeMdx } from "./mdx-safety"

export const BLOG_CONTENT_DIR = "src/features/doc/content/blog"

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MAX_CONTENT_BYTES = 100_000

/**
 * The slug becomes a file path under BLOG_CONTENT_DIR, so the pattern is also
 * what keeps a submission from writing anywhere else in the repository.
 */
const slugSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(SLUG_PATTERN, "lowercase letters, digits and single hyphens only")

export const postInputShape = {
  title: z.string().trim().min(1).max(120).describe("Post title."),
  description: z
    .string()
    .trim()
    .min(1)
    .max(300)
    .describe("One or two sentences shown in listings and link previews."),
  content: z
    .string()
    .min(1)
    .superRefine((value, ctx) => {
      if (Buffer.byteLength(value, "utf8") > MAX_CONTENT_BYTES) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `must be at most ${MAX_CONTENT_BYTES} bytes`,
        })
        return
      }
      const unsafe = findUnsafeMdx(value)
      if (unsafe) ctx.addIssue({ code: z.ZodIssueCode.custom, message: unsafe })
    })
    .describe(
      "Post body in MDX without frontmatter. Use Markdown; start sections at ## headings."
    ),
  slug: slugSchema
    .optional()
    .describe("URL slug. Derived from the title when omitted."),
  image: z
    .string()
    .regex(/^(\/|https:\/\/)\S+$/, "must be a site path or an https URL")
    .optional()
    .describe("Optional social image, a path under /public or an https URL."),
}

export const postInputSchema = z.object(postInputShape).strict()

export type PostInput = z.infer<typeof postInputSchema>

export type PreparedPost = {
  slug: string
  path: string
  title: string
  file: string
}

export function slugify(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "")
}

/** Posts are dated by the owner's calendar day, not the server's UTC day. */
export function manilaDate(now: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now)
}

export async function preparePost(
  input: PostInput,
  now = new Date()
): Promise<PreparedPost | { error: string }> {
  const slug = input.slug ?? slugify(input.title)
  if (!slugSchema.safeParse(slug).success) {
    return { error: "slug: could not derive a valid slug; pass one explicitly" }
  }

  const date = manilaDate(now)
  const frontmatter = {
    title: input.title,
    description: input.description,
    ...(input.image ? { image: input.image } : {}),
    createdAt: date,
    updatedAt: date,
  }
  const body = input.content.trim()

  // CI runs `prettier --check` on content, so the committed file must already be formatted.
  // Embedded code is left alone, matching the .prettierrc override for content.
  const file = await format(matter.stringify(`\n${body}\n`, frontmatter), {
    parser: "mdx",
    plugins: [markdownPlugin, yamlPlugin],
    embeddedLanguageFormatting: "off",
  })

  /** The schema saw the raw input; this checks the body exactly as the site will read it. */
  const unsafe = findUnsafeMdx(matter(file).content)
  if (unsafe) return { error: `content: ${unsafe}` }

  return {
    slug,
    path: `${BLOG_CONTENT_DIR}/${slug}.mdx`,
    title: input.title,
    file,
  }
}

export function formatIssues(error: z.ZodError) {
  return error.issues.map((issue) => ({
    field: issue.path.join(".") || "(root)",
    message: issue.message,
  }))
}
