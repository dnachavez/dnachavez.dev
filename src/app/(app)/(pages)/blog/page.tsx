import { Suspense } from "react"
import type { Metadata } from "next"
import type { Blog, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { BLOG_INFO, X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { baseOpenGraph } from "@/lib/metadata"
import { absoluteUrl } from "@/lib/utils"
import {
  PageHeading,
  PageHeadingBackLink,
  PageHeadingTitle,
} from "@/components/page-heading"
import { PostList } from "@/features/blog/components/post-list"
import { PostListWithSearch } from "@/features/blog/components/post-list-with-search"
import { PostSearchInput } from "@/features/blog/components/post-search-input"
import { getBlogPosts } from "@/features/doc/data/documents"

const { title, description } = BLOG_INFO

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    ...baseOpenGraph,
    url: "/blog",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [ogImage],
  },
}

/**
 * Both types on one node: the page is a Blog by subject and a CollectionPage
 * by form, and declaring only the former leaves the listing-page reading to be
 * inferred. schema-dts models `@type` as a single literal, hence the cast.
 */
const BLOG_PAGE_TYPE = ["CollectionPage", "Blog"] as unknown as "Blog"

function getBlogJsonLd(
  posts: { slug: string; metadata: { title: string; createdAt: string } }[]
): WithContext<Blog> {
  return {
    "@context": "https://schema.org",
    "@type": BLOG_PAGE_TYPE,
    "@id": absoluteUrl("/blog"),
    name: title,
    description,
    url: absoluteUrl("/blog"),
    inLanguage: "en-US",
    isPartOf: { "@id": JSON_LD_ID.website },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(`/blog/${post.slug}`),
      headline: post.metadata.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: new Date(post.metadata.createdAt).toISOString(),
    })),
  }
}

export default function Page() {
  const allPosts = getBlogPosts()

  return (
    <>
      <JsonLdScript data={getBlogJsonLd(allPosts)} />

      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Blog",
            href: "/blog",
          },
        ])}
      />

      <div className="min-h-svh">
        <div className="relative z-2 bg-background pb-4">
          <PageHeading>
            <PageHeadingBackLink href="/">Home</PageHeadingBackLink>
            <div className="flex w-full items-center justify-between gap-4">
              <PageHeadingTitle>{title}</PageHeadingTitle>
              <div className="w-full max-w-64 *:data-[slot=input-group]:h-8">
                <Suspense
                  fallback={
                    <div className="flex h-8 w-full rounded-lg border border-input dark:bg-input/30" />
                  }
                >
                  <PostSearchInput />
                </Suspense>
              </div>
            </div>
          </PageHeading>

          <Suspense fallback={<PostList posts={allPosts} />}>
            <PostListWithSearch posts={allPosts} />
          </Suspense>
        </div>
      </div>
    </>
  )
}
