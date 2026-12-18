"use client"

import { useEffect } from "react"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"

import { useSearchQuery } from "../hooks/use-search-query"

export function PostSearchInput() {
  const { query, setQuery } = useSearchQuery()

  useHotkeys("esc", () => setQuery(null), { enableOnFormTags: true })

  useEffect(() => {
    if (query && query.length >= 2) {
      const timeoutId = setTimeout(() => {
        trackEvent({
          name: "blog_search",
          properties: {
            query: query,
            query_length: query.length,
          },
        })
      }, 500)

      return () => clearTimeout(timeoutId)
    }
  }, [query])

  return (
    <div className="flex items-center gap-2 border-b border-faint/40 bg-background pb-0.5 font-mono text-sm focus-within:border-ink">
      <input
        type="search"
        aria-label="Search blog"
        placeholder="search…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full min-w-0 bg-transparent text-right text-ink outline-none placeholder:text-faint [&::-webkit-search-cancel-button]:hidden"
      />
      {query.length > 0 && (
        <button
          type="button"
          className="faint-link"
          onClick={() => setQuery(null)}
        >
          clear
        </button>
      )}
    </div>
  )
}
