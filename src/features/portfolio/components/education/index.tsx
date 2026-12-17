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
                sub={program(item)}
                defaultOpen={item.isExpanded}
              >
                <DetailBullets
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

/** "Bachelor of Science in Computer Science", or "<strand> (SHS)" for senior high school. */
function program({ degree, fieldOfStudy }: EducationType) {
  if (degree === "Senior High School" && fieldOfStudy) {
    return `${fieldOfStudy} (SHS)`
  }
  return [degree, fieldOfStudy].filter(Boolean).join(" in ") || undefined
}
