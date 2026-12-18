import type { Route } from "next"

import { IndexMore } from "@/components/index-list"

/**
 * Footer link out of a homepage panel to its full listing page.
 *
 * Replaces the previous inline "Show more" collapsibles. Those kept the extra
 * items out of the server-rendered HTML while still serializing them into the
 * RSC payload, so the content cost bytes on every visit and was invisible to
 * crawlers, which do not click. A real link puts it on an indexable URL.
 */
export function PanelViewAll({
  href,
  children,
}: {
  href: Route
  children: React.ReactNode
}) {
  return <IndexMore href={href}>{children}</IndexMore>
}
