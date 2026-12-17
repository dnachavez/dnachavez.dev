import { Fragment } from "react"

import {
  Panel,
  PanelDescription,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { GEAR } from "@/features/portfolio/data/gear"
import type { Gear } from "@/features/portfolio/types/gear"

const ID = "gear"

export function Gear() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Gear</a>
          <PanelTitleSup>({GEAR.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>

        <PanelDescription>
          The hardware and tools I use to build, create and stay productive — my
          desk configuration, daily carry.
        </PanelDescription>
      </PanelHeader>

      <dl className="grid gap-y-2 px-4 pt-3 font-mono text-sm sm:grid-cols-[22ch_minmax(0,1fr)] sm:gap-x-[3ch]">
        {Object.entries(groupByCategory(GEAR)).map(([category, items]) => (
          <div key={category} className="contents">
            <dt className="text-faint max-sm:mt-2">
              <span className="plate-inline">{category}</span>
            </dt>
            <dd className="text-ink">
              {items.map((item, index) => (
                <Fragment key={item.name}>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener"
                      className="underline-offset-4 hover:underline"
                    >
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                  {index < items.length - 1 && ", "}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}

function groupByCategory(items: Gear[]): Record<string, Gear[]> {
  return items.reduce<Record<string, Gear[]>>((acc, item) => {
    ;(acc[item.category] ??= []).push(item)
    return acc
  }, {})
}
