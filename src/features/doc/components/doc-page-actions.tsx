// Thanks @fumadocs

"use client"

import { useMemo, useRef, useState } from "react"
import { useTiks } from "@rexa-developer/tiks/react"

import type { CopyState } from "@/hooks/use-copy-to-clipboard"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const cache = new Map<string, string>()

export function LLMCopyButton({ markdownUrl }: { markdownUrl: string }) {
  const [state, setState] = useState<CopyState>("idle")
  const [isCopying, setIsCopying] = useState(false)
  const operationRef = useRef(false)

  const { success, error } = useTiks()

  const handleCopy = async () => {
    if (operationRef.current) return

    operationRef.current = true

    const loadingTimer = setTimeout(() => {
      setIsCopying(true)
    }, 150)

    try {
      const cached = cache.get(markdownUrl)
      if (cached) {
        await navigator.clipboard.writeText(cached)
      } else {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": fetch(markdownUrl)
              .then((res) => res.text())
              .then((content) => {
                cache.set(markdownUrl, content)
                return content
              }),
          }),
        ])
      }
      success()
      setState("done")
    } catch {
      error()
      setState("error")
    } finally {
      clearTimeout(loadingTimer)
      setIsCopying(false)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      operationRef.current = false
      setState("idle")
    }
  }

  return (
    <button
      type="button"
      className="faint-link plate cursor-pointer font-mono text-sm"
      aria-busy={isCopying}
      disabled={isCopying}
      onClick={handleCopy}
    >
      {state === "done" ? "copied" : state === "error" ? "failed" : "copy page"}
    </button>
  )
}

function getPrompt(url: string, isComponent?: boolean) {
  if (isComponent) {
    return `I'm looking at this component documentation: ${url}
I want to use it in a React (TypeScript) project.
Help me understand how to use it step-by-step, including explaining key concepts, showing practical examples with TypeScript code, and pointing out common pitfalls.
Be ready to answer follow-up questions and help debug issues based on the documentation.`
  }

  return `Read ${url}, I want to ask questions about it.`
}

export function ViewOptions({
  markdownUrl,
  isComponent = false,
}: {
  markdownUrl: string
  isComponent?: boolean
}) {
  const items = useMemo(() => {
    const fullMarkdownUrl =
      typeof window !== "undefined"
        ? new URL(markdownUrl, window.location.origin).toString()
        : markdownUrl

    const q = getPrompt(fullMarkdownUrl, isComponent)

    const _items = [
      {
        title: "View as Markdown",
        href: fullMarkdownUrl,
      },
      {
        title: "Open in GitHub",
        href: `https://github.com/dnachavez/dnachavez.dev/blob/main/src/features/doc/content/${markdownUrl.replace(/^\//, "")}`,
      },
      {
        title: "Open in ChatGPT",
        href: `https://chatgpt.com/?${new URLSearchParams({
          hints: "search",
          q,
        })}`,
      },
      {
        title: "Open in Claude",
        href: `https://claude.ai/new?${new URLSearchParams({
          q,
        })}`,
      },
      {
        title: "Open in Cursor",
        href: `https://cursor.com/link/prompt?${new URLSearchParams({
          text: q,
        })}`,
      },
      {
        title: "Open in Grok",
        href: `https://grok.com/?${new URLSearchParams({
          q,
        })}`,
      },
      {
        title: "Open in Scira AI",
        href: `https://scira.ai/?${new URLSearchParams({
          q,
        })}`,
      },
    ]

    if (isComponent) {
      _items.splice(2, 0, {
        title: "Open in v0",
        href: `https://v0.app/?${new URLSearchParams({
          q,
        })}`,
      })
    }

    return _items
  }, [markdownUrl, isComponent])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="faint-link plate cursor-pointer font-mono text-sm"
        >
          open in ↓
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-fit rounded-none border border-faint/40 bg-background p-1 font-mono text-sm shadow-none ring-0"
        align="end"
        collisionPadding={16}
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {items.map(({ title, href }) => (
          <DropdownMenuItem
            className="rounded-none text-faint focus:bg-ink focus:text-background"
            key={href}
            asChild
          >
            <a href={href} rel="noopener" target="_blank">
              {title}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function LLMCopyButtonWithViewOptions({
  markdownUrl,
  isComponent = false,
}: {
  markdownUrl: string
  isComponent?: boolean
}) {
  return (
    <>
      <LLMCopyButton markdownUrl={markdownUrl} />
      <ViewOptions markdownUrl={markdownUrl} isComponent={isComponent} />
    </>
  )
}
