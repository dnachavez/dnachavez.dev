import { MAIN_NAV, MOBILE_NAV } from "@/config/site"
import { HideOnHome, ShowOnHome } from "@/components/hide-on-home"
import { NavDesktop } from "@/components/nav-desktop"
import { NavMobile } from "@/components/nav-mobile"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"

export function SiteHeader() {
  // Not sticky: like jarocki.me, the header sits below a tall band of open
  // space where the backdrop shows.
  return (
    <header className="relative z-2 max-w-screen overflow-x-clip px-2 pt-[clamp(32px,9vh,96px)]">
      <div className="relative z-2 mx-auto flex min-h-(--header-height) items-center gap-4 bg-background px-4 group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <ShowOnHome>
          <ProfileHeader />
        </ShowOnHome>
        <HideOnHome>
          <ProfileHeader nameAs="p" />
        </HideOnHome>

        <div className="ml-auto">
          <NavDesktop items={MAIN_NAV} />
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <NavMobile items={MOBILE_NAV} />
        </div>
      </div>
    </header>
  )
}
