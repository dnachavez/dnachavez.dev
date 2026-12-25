import { PRODUCTS } from "@/features/portfolio/data/products"

const content = `# Products

${PRODUCTS.map(
  (item) =>
    `## ${item.title}\n\nProduct URL: ${item.link}\n\nCategory: ${item.category}\n\nPlatform: ${item.platform}\n\nSkills: ${item.skills.join(", ")}\n\n${item.description}`
).join("\n\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  })
}
