import { Fragment } from "react"

import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { Panel, PanelHeader, PanelTitle } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "stack"

export function TechStack() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Stack</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <dl className="grid gap-y-2 px-4 pt-3 font-mono text-sm sm:grid-cols-[22ch_minmax(0,1fr)] sm:gap-x-[3ch]">
        {Object.entries(groupByCategory(TECH_STACK)).map(
          ([category, items]) => (
            <div key={category} className="contents">
              <dt className="text-faint max-sm:mt-2">
                <span className="plate-inline">{category}</span>
              </dt>
              <dd className="text-ink">
                {items.map((item, index) => (
                  <Fragment key={item.key}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      className="underline-offset-4 hover:underline"
                    >
                      {item.title}
                    </a>
                    {index < items.length - 1 && ", "}
                  </Fragment>
                ))}
              </dd>
            </div>
          )
        )}
      </dl>
    </Panel>
  )
}

function groupByCategory(
  items: TechStackType[]
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  }, {})
}
