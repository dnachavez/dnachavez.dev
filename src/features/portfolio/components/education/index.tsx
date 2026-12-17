import { IndexDisclosure, IndexList } from "@/components/index-list"
import { DetailBullets } from "@/features/portfolio/components/detail-bullets"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { EDUCATION } from "@/features/portfolio/data/education"
import type { Education as EducationType } from "@/features/portfolio/types/education"

const ID = "education"

export function Education() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Education</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {EDUCATION.map((item) => {
            const [month, year] = item.period.start.split(".")
            return (
              <IndexDisclosure
                key={item.id}
                id={`education-${item.id}`}
                lead={`${year}.${month}`}
                main={item.school}
                defaultOpen={item.isExpanded}
              >
                <DetailBullets
                  first={program(item)}
                  description={item.description}
                  listLabel="Skills"
                  list={item.skills}
                />
              </IndexDisclosure>
            )
          })}
        </IndexList>
      </PanelContent>
    </Panel>
  )
}

function program({ degree, fieldOfStudy }: EducationType) {
  const strand = fieldOfStudy?.match(/^(.+) Strand$/)?.[1]
  if (strand) return `Strand: ${strand}`
  const name = [degree, fieldOfStudy].filter(Boolean).join(" in ")
  return name ? `Degree: ${name}` : undefined
}
