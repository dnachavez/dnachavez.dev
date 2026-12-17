import dynamic from "next/dynamic"
import Link from "next/link"

import { MAIN_NAV } from "@/config/site"
import { NavDesktop } from "@/components/nav-desktop"
import { ThemeToggle } from "@/components/theme-toggle"
import { getAllDocs } from "@/features/doc/data/documents"
import type { DocPreview } from "@/features/doc/types/document"
import { USER } from "@/features/portfolio/data/user"

const BrandContextMenu = dynamic(
  () => import("@/components/brand-context-menu")
)

const CommandMenu = dynamic(() => import("@/components/command-menu"))

export function SiteHeader() {
  const docs = getAllDocs()

  // Minimize data serialized to client component - only send necessary fields
  const docPreviews: DocPreview[] = docs.map((doc) => ({
    slug: doc.slug,
    title: doc.metadata.title,
    category: doc.metadata.category,
  }))

  // Not sticky: like jarocki.me, the header sits below a tall band of open
  // space where the backdrop shows.
  return (
    <header className="relative z-2 max-w-screen overflow-x-clip px-2 pt-[clamp(32px,9vh,96px)]">
      <div className="relative z-2 mx-auto flex h-(--header-height) items-center gap-4 bg-background px-4 group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <BrandContextMenu>
          <Link
            href="/"
            className="font-pixel text-[28px] leading-none text-ink"
          >
            {USER.displayName}
          </Link>
        </BrandContextMenu>

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="flex items-center gap-1 max-sm:*:data-[slot=command-menu-trigger]:hidden">
          <CommandMenu docs={docPreviews} enabledHotkeys />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
