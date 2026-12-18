import matter from "gray-matter"
import * as markdownPlugin from "prettier/plugins/markdown"
import * as yamlPlugin from "prettier/plugins/yaml"
import { format } from "prettier/standalone"
import { describe, expect, it } from "vitest"

import { manilaDate, postInputSchema, preparePost, slugify } from "./post"

const valid = {
  title: "Hello, World: Señor's post",
  description: "A short description.",
  content: "## Intro\n\nBody text.",
}

describe("postInputSchema", () => {
  it("accepts a minimal post", () => {
    expect(postInputSchema.safeParse(valid).success).toBe(true)
  })

  it.each([
    ["path traversal slug", { slug: "../../etc" }],
    ["uppercase slug", { slug: "Hello" }],
    ["unknown key", { pinned: true }],
    ["import line", { content: "import X from 'y'\n\nhi" }],
    ["export line", { content: "hi\n\nexport const a = 1" }],
    ["file= fence", { content: "```ts file=../../.env\n```" }],
    ["file= fence in a blockquote", { content: "> ```ts file=x\n> ```" }],
    ["file= fence in a list", { content: "- item\n\n  ~~~ts file=x\n  ~~~" }],
    ["entity-encoded file=", { content: "```ts file&#61;x\n```" }],
    ["escaped file=", { content: "```ts file\\=x\n```" }],
    ["invalid MDX", { content: "<div>" }],
    ["flow expression", { content: "{process.env.SECRET}" }],
    ["text expression", { content: "hi {1 + 1}" }],
    ["attribute expression", { content: "<FramedImage src={x} />" }],
    ["spread attribute", { content: "<FramedImage {...x} />" }],
    ["oversize body", { content: "a".repeat(100_001) }],
    ["javascript image", { image: "javascript:alert(1)" }],
    ["empty title", { title: "  " }],
  ])("rejects %s", (_, override) => {
    expect(postInputSchema.safeParse({ ...valid, ...override }).success).toBe(
      false
    )
  })
})

it.each([
  ["prose", "You can import data and export a report."],
  ["inline code", "Use `import x from 'y'` here."],
  [
    "a fenced code sample",
    '```ts\nimport { z } from "zod"\nexport const a = 1\n```',
  ],
])("allows import and export in %s", (_, content) => {
  expect(postInputSchema.safeParse({ ...valid, content }).success).toBe(true)
})

it("allows file= in prose and plain code", () => {
  const content = "Set `file=x` here.\n\n```sh\necho file=x\n```"
  expect(postInputSchema.safeParse({ ...valid, content }).success).toBe(true)
})

describe("slugify", () => {
  it("strips accents and punctuation", () => {
    expect(slugify(valid.title)).toBe("hello-world-senor-s-post")
  })
})

describe("manilaDate", () => {
  it("uses the Manila calendar day", () => {
    expect(manilaDate(new Date("2026-12-18T17:00:00Z"))).toBe("2026-12-19")
  })
})

describe("preparePost", () => {
  it("builds a file that parses back to string dates", async () => {
    const post = await preparePost(valid, new Date("2026-12-18T04:00:00Z"))
    if ("error" in post) throw new Error(post.error)

    expect(post.path).toBe(
      "src/features/doc/content/blog/hello-world-senor-s-post.mdx"
    )
    const parsed = matter(post.file)
    expect(parsed.data).toEqual({
      title: valid.title,
      description: valid.description,
      createdAt: "2026-12-18",
      updatedAt: "2026-12-18",
    })
    expect(parsed.content.trim()).toBe(valid.content)
  })

  it.each([
    ["ESM", "    export const a = 1"],
    ["file= fence", "    ```ts file=x\n    ```"],
  ])(
    "rejects %s hidden behind indentation the trim removes",
    async (_, content) => {
      expect(await preparePost({ ...valid, content })).toEqual({
        error: expect.stringContaining("content:"),
      })
    }
  )

  it("errors when no slug can be derived", async () => {
    expect(await preparePost({ ...valid, title: "!!!" })).toEqual({
      error: expect.stringContaining("slug"),
    })
  })

  it("writes a file that passes the repository's prettier check", async () => {
    const post = await preparePost(
      {
        ...valid,
        content:
          "Some *emphasis* and a list:\n\n* one\n* two\n\n```ts\nconst a = 'x'\n```",
      },
      new Date("2026-12-18T04:00:00Z")
    )
    if ("error" in post) throw new Error(post.error)

    expect(post.file).toContain("_emphasis_")
    expect(post.file).toContain("const a = 'x'")
    expect(
      await format(post.file, {
        parser: "mdx",
        plugins: [markdownPlugin, yamlPlugin],
        embeddedLanguageFormatting: "off",
      })
    ).toBe(post.file)
  })
})
