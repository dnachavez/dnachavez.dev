import { compareDesc } from "date-fns"

import { IndexList, IndexRow } from "@/components/index-list"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { AWARDS } from "@/features/portfolio/data/awards"

const SORTED_AWARDS = [...AWARDS].sort((a, b) => {
  return compareDesc(new Date(a.date), new Date(b.date))
})

const ID = "awards"

export function Awards() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Awards</a>
          <PanelTitleSup>({AWARDS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {SORTED_AWARDS.map((item) => (
            <IndexRow
              key={item.id}
              href={item.referenceLink}
              external
              lead={
                <time dateTime={item.date}>{item.date.replace("-", ".")}</time>
              }
              main={item.title}
              trail={item.prize}
              stackTrail
              clip
            />
          ))}
        </IndexList>
      </PanelContent>
    </Panel>
  )
}
