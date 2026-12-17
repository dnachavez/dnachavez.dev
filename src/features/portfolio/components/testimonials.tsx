import {
  ExternalLink,
  IndexDisclosure,
  IndexList,
} from "@/components/index-list"
import {
  TESTIMONIALS_1,
  TESTIMONIALS_2,
} from "@/features/portfolio/data/testimonials"

import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel"
import { PanelViewAll } from "./panel-view-all"

const ID = "testimonials"

const TESTIMONIALS = [...TESTIMONIALS_1, ...TESTIMONIALS_2]
  .sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999))
  .slice(0, 6)

export function Testimonials() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>Trusted by clients</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="1ch">
          {TESTIMONIALS.map((item) => (
            <IndexDisclosure
              key={item.url}
              lead={null}
              main={item.authorName}
              sub={item.authorTagline}
            >
              <div className="plate space-y-1">
                <p className="font-serif text-base leading-relaxed text-body">
                  {item.quote}
                </p>
                <ExternalLink href={item.url} className="faint-link">
                  Source <span aria-hidden>↗</span>
                </ExternalLink>
              </div>
            </IndexDisclosure>
          ))}
        </IndexList>
      </PanelContent>

      <PanelViewAll href="/testimonials">Show more</PanelViewAll>
    </Panel>
  )
}
