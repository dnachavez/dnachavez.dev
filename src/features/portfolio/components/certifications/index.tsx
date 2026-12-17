import { format } from "date-fns"

import { IndexList, IndexRow } from "@/components/index-list"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications"

const ID = "certs"

export function Certifications() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Certifications</a>
          <PanelTitleSup>({CERTIFICATIONS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {CERTIFICATIONS.map((item) => (
            <IndexRow
              key={item.credentialURL || item.title}
              href={item.credentialURL || undefined}
              external
              lead={
                <time dateTime={item.issueDate}>
                  {format(new Date(item.issueDate), "yyyy.MM.dd")}
                </time>
              }
              main={item.title}
              trail={item.issuer}
              stackTrail
              clip
            />
          ))}
        </IndexList>
      </PanelContent>
    </Panel>
  )
}
