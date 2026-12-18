import dynamic from "next/dynamic"

import { MOBILE_NAV } from "@/config/site"
import { cn } from "@/lib/utils"

const NavMobile = dynamic(() => import("@/components/nav-mobile"))
// Dynamic like its neighbours, which also keeps `CHAT_COPY` — and the whole
// `USER` object behind it — out of every page's main bundle.
const ChatNavItem = dynamic(
  () => import("@/features/chat/components/chat-nav-item")
)

export function SiteBottomNav() {
  return (
    <div
      className={cn(
        "fixed! bottom-[calc(--spacing(2)+env(safe-area-inset-bottom,0))] left-1/2 z-50 flex w-fit -translate-x-1/2 items-center rounded-xl bg-popover py-1 pr-1 pl-2.5 shadow-md ring ring-foreground/10 sm:hidden dark:ring-foreground/20"
      )}
    >
      <ChatNavItem />
      <NavMobile items={MOBILE_NAV} />
    </div>
  )
}
