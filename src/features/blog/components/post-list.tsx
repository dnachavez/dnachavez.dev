import { format } from "date-fns"

import { IndexList, IndexRow } from "@/components/index-list"
import type { Doc } from "@/features/doc/types/document"

export function PostList({ posts }: { posts: Doc[] }) {
  if (posts.length === 0) {
    return <p className="px-4 pt-4 text-faint">No posts found.</p>
  }

  return (
    <div className="px-4 pt-4">
      <IndexList lead="10ch">
        {posts.map((post) => (
          <IndexRow
            key={post.slug}
            href={`/blog/${post.slug}`}
            lead={
              <time dateTime={new Date(post.metadata.createdAt).toISOString()}>
                {format(new Date(post.metadata.createdAt), "yyyy.MM.dd")}
              </time>
            }
            main={post.metadata.title}
            trail={post.metadata.new ? "new" : undefined}
            clip
          />
        ))}
      </IndexList>
    </div>
  )
}
