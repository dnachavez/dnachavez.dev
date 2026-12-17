import { IndexDisclosure, IndexList } from "@/components/index-list"
import { DetailBullets } from "@/features/portfolio/components/detail-bullets"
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
        <IndexList lead="25ch">
          {TESTIMONIALS.map((item) => (
            <IndexDisclosure
              key={item.url}
              lead={
                <span className="whitespace-nowrap">{item.authorName}</span>
              }
              main={null}
              alignDetail="lead"
              trail={item.authorTagline}
            >
              <DetailBullets
                description={item.quote}
                link={item.url}
                linkLabel="Source"
              />
            </IndexDisclosure>
          ))}
        </IndexList>
      </PanelContent>

      <PanelViewAll href="/testimonials">Show more</PanelViewAll>
    </Panel>
  )
}
