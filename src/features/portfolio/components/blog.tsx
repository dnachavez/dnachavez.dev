import { format } from "date-fns"

import { IndexList, IndexRow } from "@/components/index-list"
import { getBlogPosts } from "@/features/doc/data/documents"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { PanelViewAll } from "@/features/portfolio/components/panel-view-all"

const ID = "blog"

export function Blog() {
  const allPosts = getBlogPosts()

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Blog</a>
          <PanelTitleSup>({allPosts.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <IndexList lead="10ch">
          {allPosts.slice(0, 6).map((post) => (
            <IndexRow
              key={post.slug}
              href={`/blog/${post.slug}`}
              lead={
                <time
                  dateTime={new Date(post.metadata.createdAt).toISOString()}
                >
                  {format(new Date(post.metadata.createdAt), "yyyy.MM.dd")}
                </time>
              }
              main={post.metadata.title}
              trail={post.metadata.new ? "new" : undefined}
              clip
            />
          ))}
        </IndexList>
      </PanelContent>

      <PanelViewAll href="/blog">All posts</PanelViewAll>
    </Panel>
  )
}
