import { addQueryParams } from "@/utils/url"

import { UTM_PARAMS } from "@/config/site"
import { IndexList, IndexRow } from "@/components/index-list"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

const CV_URL =
  "https://drive.google.com/file/d/1v-59VtqLKi38X3ws97qXN-oW4ch5qMEw/view?usp=sharing"

export function SocialLinks() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>
          Elsewhere
          <span className="sr-only">
            : where to find {USER.displayName} online
          </span>
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="12ch">
          {SOCIAL_LINKS.map((item) => (
            <IndexRow
              key={item.name}
              href={addQueryParams(item.href, UTM_PARAMS)}
              external
              lead={item.title}
              main={item.handle}
              trail={<span aria-hidden>↗</span>}
            />
          ))}

          {/* The /vcard route builds a real contact card from USER. */}
          <IndexRow
            href="/vcard"
            download
            lead="Contact"
            main="Save as .vcf"
            trail={<span aria-hidden>↓</span>}
          />
          <IndexRow
            href={CV_URL}
            external
            lead="CV"
            main="View or download"
            trail={<span aria-hidden>↗</span>}
          />
          <IndexRow
            href="/llms.txt"
            external
            lead="llms.txt"
            main="This site, for LLMs"
            trail={<span aria-hidden>↗</span>}
          />
          <IndexRow
            href="/rss"
            external
            lead="RSS"
            main="Blog feed"
            trail={<span aria-hidden>↗</span>}
          />
        </IndexList>
      </PanelContent>
    </Panel>
  )
}
