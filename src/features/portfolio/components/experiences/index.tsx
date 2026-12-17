import { IndexDisclosure, IndexList } from "@/components/index-list"
import { DetailBullets } from "@/features/portfolio/components/detail-bullets"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { PanelViewAll } from "@/features/portfolio/components/panel-view-all"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import type {
  Experience,
  ExperiencePosition,
} from "@/features/portfolio/types/experiences"

import { ExperienceItem } from "./experience-item"

const ID = "experience"

/** How many roles the homepage shows before linking to the full history. */
const MAX = 3

export function Experiences() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Experience</a>
          <PanelTitleSup>({EXPERIENCES.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {EXPERIENCES.slice(0, MAX).flatMap((experience) =>
            experience.positions.map((position) => (
              <PositionRow
                key={`${experience.id}-${position.id}`}
                experience={experience}
                position={position}
              />
            ))
          )}
        </IndexList>
      </PanelContent>

      {EXPERIENCES.length > MAX && (
        <PanelViewAll href="/experience">Show more</PanelViewAll>
      )}
    </Panel>
  )
}

export function ExperienceList({
  experiences,
  headingAs,
}: {
  experiences: Experience[]
  headingAs?: "h2" | "h3"
}) {
  return (
    <>
      {experiences.map((experience) => (
        <ExperienceItem
          key={experience.id}
          experience={experience}
          headingAs={headingAs}
        />
      ))}
    </>
  )
}

function PositionRow({
  experience,
  position,
}: {
  experience: Experience
  position: ExperiencePosition
}) {
  const [month, year] = position.employmentPeriod.start.split(".")
  const lead = year ? `${year}.${month}` : month
  const location = [
    experience.locationShort ?? experience.location,
    experience.locationType && `(${experience.locationType})`,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <IndexDisclosure
      lead={lead}
      main={experience.companyName}
      sub={position.title}
      trail={location}
      defaultOpen={position.isExpanded}
    >
      <DetailBullets
        description={position.description}
        listLabel="Skills"
        list={position.skills}
        link={experience.companyWebsite}
      />
    </IndexDisclosure>
  )
}
