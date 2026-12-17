import { cn } from "@/lib/utils"
import { Prose } from "@/components/ui/typography"
import { Markdown } from "@/components/markdown"

/** Description, a labelled list and an optional link, as one Markdown bullet list. */
export function DetailBullets({
  first,
  description,
  listLabel,
  list,
  link,
}: {
  first?: string
  description?: string
  listLabel: string
  list?: string[]
  link?: string
}) {
  const lines: string[] = first ? [`- ${first}`] : []
  if (description) {
    lines.push(
      ...description
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => (/^\s*- /.test(line) ? line : `- ${line}`))
    )
  }
  if (list?.length) lines.push(`- ${listLabel}: ${list.join(", ")}`)
  if (link) lines.push(`- Visit: [${displayUrl(link)}](${link})`)

  return (
    <Prose
      className={cn(
        "prose-sm leading-[1.72] prose-ul:my-0 prose-li:my-1",
        // Truncating the li itself would clip its outside bullet, so the link truncates
        // in the room left after the 7ch "Visit: " label.
        link &&
          "[&>div>ul>li:last-child]:whitespace-nowrap [&>div>ul>li:last-child>a]:inline-block [&>div>ul>li:last-child>a]:max-w-[calc(100%-7ch)] [&>div>ul>li:last-child>a]:truncate [&>div>ul>li:last-child>a]:align-bottom"
      )}
    >
      <div className="plate">
        <Markdown>{lines.join("\n")}</Markdown>
      </div>
    </Prose>
  )
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
}
