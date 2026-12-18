"use client"

import { copyText } from "@/utils/copy"
import { toast } from "sonner"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DocShareMenu({ title, url }: { title: string; url: string }) {
  const absoluteUrl = url.startsWith("http")
    ? url
    : typeof window !== "undefined"
      ? new URL(url, window.location.origin).toString()
      : url

  const urlEncoded = encodeURIComponent(absoluteUrl)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="faint-link plate cursor-pointer font-mono text-sm"
        >
          share ↓
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-fit rounded-none border border-faint/40 bg-background p-1 font-mono text-sm shadow-none ring-0"
        align="end"
        collisionPadding={16}
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <DropdownMenuItem
          className="rounded-none text-faint focus:bg-ink focus:text-background"
          onClick={() => {
            copyText(absoluteUrl)
            toast.success("Link copied")
          }}
        >
          Copy link
        </DropdownMenuItem>

        <DropdownMenuItem
          className="rounded-none text-faint focus:bg-ink focus:text-background"
          asChild
        >
          <a
            href={`https://x.com/intent/tweet?url=${urlEncoded}`}
            target="_blank"
            rel="noopener"
          >
            Share on X
          </a>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="rounded-none text-faint focus:bg-ink focus:text-background"
          asChild
        >
          <a
            href={`https://www.linkedin.com/sharing/share-offsite?url=${urlEncoded}`}
            target="_blank"
            rel="noopener"
          >
            Share on LinkedIn
          </a>
        </DropdownMenuItem>

        {typeof navigator !== "undefined" && "share" in navigator && (
          <DropdownMenuItem
            className="rounded-none text-faint focus:bg-ink focus:text-background"
            onClick={(e) => {
              e.preventDefault() // Prevent the menu from closing
              navigator.share({ title, url: absoluteUrl }).catch(() => {})
            }}
          >
            Other app
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
