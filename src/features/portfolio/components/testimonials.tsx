import { IndexList, IndexRow } from "@/components/index-list"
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
        <IndexList lead="21ch">
          {TESTIMONIALS.map((item) => (
            <IndexRow
              key={item.url}
              href={item.url}
              external
              lead={
                <span className="whitespace-nowrap">{item.authorName}</span>
              }
              main={item.quote}
              clip
            />
          ))}
        </IndexList>
      </PanelContent>

      <PanelViewAll href="/testimonials">Show more</PanelViewAll>
    </Panel>
  )
}
