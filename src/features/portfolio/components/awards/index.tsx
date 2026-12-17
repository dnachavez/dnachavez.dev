import { compareDesc } from "date-fns"

import { Prose } from "@/components/ui/typography"
import { IndexList, IndexRow } from "@/components/index-list"
import { Markdown } from "@/components/markdown"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { AWARDS } from "@/features/portfolio/data/awards"
import type { Award } from "@/features/portfolio/types/awards"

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
            <AwardRow key={item.id} award={item} />
          ))}
        </IndexList>
      </PanelContent>
    </Panel>
  )
}

function AwardRow({ award }: { award: Award }) {
  const date = <time dateTime={award.date}>{award.date.replace("-", ".")}</time>

  if (!award.description) {
    return (
      <IndexRow
        href={award.referenceLink}
        external
        lead={date}
        main={award.title}
        trail={award.prize}
        stackTrail
        clip
      />
    )
  }

  return (
    <li>
      <details className="group/award">
        <summary className="index-row">
          <span className="text-faint">
            <span className="plate-inline">
              {date}{" "}
              <span aria-hidden className="group-open/award:hidden">
                +
              </span>
              <span aria-hidden className="hidden group-open/award:inline">
                −
              </span>
            </span>
          </span>
          <span className="index-clip text-ink">{award.title}</span>
          <span className="index-trail index-trail-stack text-faint">
            <span className="plate-inline">{award.prize}</span>
          </span>
        </summary>

        <div className="index-row pt-1 pb-3">
          <Prose className="col-start-2 col-end-[-1] prose-sm leading-[1.72] prose-ul:my-0 prose-ul:ps-0 prose-li:my-1 prose-li:ps-0">
            <div className="plate">
              <Markdown>{award.description}</Markdown>
            </div>
          </Prose>
        </div>
      </details>
    </li>
  )
}
