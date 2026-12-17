import { compareDesc } from "date-fns"

import { Prose } from "@/components/ui/typography"
import { IndexDisclosure, IndexList, IndexRow } from "@/components/index-list"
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
    <IndexDisclosure lead={date} main={award.title} trail={award.prize}>
      <AwardDescription>{award.description}</AwardDescription>
    </IndexDisclosure>
  )
}

function AwardDescription({ children }: { children: string }) {
  return (
    <Prose className="prose-sm leading-[1.72] prose-ul:my-0 prose-li:my-1">
      <div className="plate">
        <Markdown>{children}</Markdown>
      </div>
    </Prose>
  )
}
