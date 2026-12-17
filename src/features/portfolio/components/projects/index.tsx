import { IndexDisclosure, IndexList, IndexRow } from "@/components/index-list"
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
import { PROJECTS } from "@/features/portfolio/data/projects"
import type { Project } from "@/features/portfolio/types/projects"

const ID = "projects"

/** How many projects the homepage shows before linking to the full list. */
const MAX = 4

export function Projects() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Projects</a>
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {PROJECTS.slice(0, MAX).map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </IndexList>
      </PanelContent>

      {PROJECTS.length > MAX && (
        <PanelViewAll href="/projects">Show more</PanelViewAll>
      )}
    </Panel>
  )
}

/** "MM.YYYY" to "YYYY.MM", matching the other dated lists. */
function toYearMonth(period: string) {
  const [month, year] = period.split(".")
  return `${year}.${month}`
}

export function ProjectRow({ project }: { project: Project }) {
  const lead = toYearMonth(project.period.start)
  const hasDetail = !!project.description || project.skills.length > 0

  if (!hasDetail) {
    return (
      <IndexRow
        id={`project-${project.id}`}
        indent
        href={project.link}
        external
        lead={lead}
        main={project.title}
        clip
      />
    )
  }

  return (
    <IndexDisclosure
      id={`project-${project.id}`}
      lead={lead}
      main={project.title}
      defaultOpen={project.isExpanded}
    >
      <DetailBullets
        description={project.description}
        listLabel="Stack"
        list={project.skills}
        link={project.link}
      />
    </IndexDisclosure>
  )
}
