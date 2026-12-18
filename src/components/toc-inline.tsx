"use client"

import type { TOCItemType } from "fumadocs-core/toc"

import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import { Collapsible } from "@/components/base/collapsible-animated"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/ui/collapsible"

export function TOCInline({
  items,
  className,
  children,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof Collapsible> & {
  items: TOCItemType[]
}) {
  if (!items.length) {
    return null
  }

  return (
    <Collapsible
      className={cn("not-prose group/inline-toc font-mono text-sm", className)}
      onOpenChange={(open, eventDetails) => {
        trackEvent({ name: "toc_inline_toggle", properties: { open } })
        onOpenChange?.(open, eventDetails)
      }}
      {...props}
    >
      <CollapsibleTrigger className="faint-link plate cursor-pointer outline-none focus-visible:text-ink">
        {children ?? "On this page"}{" "}
        <span aria-hidden className="group-data-open/inline-toc:hidden">
          ↓
        </span>
        <span aria-hidden className="hidden group-data-open/inline-toc:inline">
          ↑
        </span>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul className="flex flex-col pt-1 pl-[2ch]">
          {items.map((item) => (
            <li key={item.url} className="flex py-0.5">
              <a
                href={item.url}
                data-depth={item.depth}
                className="faint-link plate data-[depth=3]:ml-[2ch] data-[depth=4]:ml-[4ch]"
                onClick={handleItemClick}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

function handleItemClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const url = e.currentTarget.getAttribute("href") ?? ""
  const title = e.currentTarget.textContent ?? ""
  const depth = Number(e.currentTarget.getAttribute("data-depth"))
  trackEvent({
    name: "toc_inline_item_click",
    properties: { url, title, depth },
  })
}
