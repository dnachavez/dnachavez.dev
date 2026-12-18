import type { Metadata, Route } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getTableOfContents } from "fumadocs-core/content/toc"
import type { BlogPosting as PageSchema, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { baseOpenGraph } from "@/lib/metadata"
import { absoluteUrl } from "@/lib/utils"
import { Prose } from "@/components/ui/typography"
import { MDX } from "@/components/mdx"
import { TOCInline } from "@/components/toc-inline"
import { TOCMinimap } from "@/components/toc-minimap"
import { DocByline } from "@/features/doc/components/doc-byline"
import { DocKeyboardShortcuts } from "@/features/doc/components/doc-keyboard-shortcuts"
import {
  DocContainer,
  DocContentCol,
  DocGrid,
  DocLeftCol,
  DocRightCol,
} from "@/features/doc/components/doc-layout"
import { LLMCopyButtonWithViewOptions } from "@/features/doc/components/doc-page-actions"
import { DocPageRoot } from "@/features/doc/components/doc-page-root"
import { DocShareMenu } from "@/features/doc/components/doc-share-menu"
import {
  findNeighbour,
  getBlogPosts,
  getDocBySlug,
} from "@/features/doc/data/documents"
import { getReadingTimeMinutes } from "@/features/doc/lib/reading-time"
import type { Doc } from "@/features/doc/types/document"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function generateStaticParams() {
  const docs = getBlogPosts()
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const slug = (await params).slug
  const doc = getDocBySlug(slug)

  if (!doc) {
    return notFound()
  }

  const { title, description, image, createdAt, updatedAt } = doc.metadata

  const postUrl = `/blog/${doc.slug}`
  const ogImage =
    image ||
    `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`

  return {
    title,
    description,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      ...baseOpenGraph,
      url: postUrl,
      type: "article",
      publishedTime: new Date(createdAt).toISOString(),
      modifiedTime: new Date(updatedAt).toISOString(),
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
}

function getPageJsonLd(doc: Doc): WithContext<PageSchema> {
  const postUrl = `/blog/${doc.slug}`

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(postUrl),
    headline: doc.metadata.title,
    description: doc.metadata.description,
    // Both branches must be absolute; Schema.org drops relative image URLs.
    image: absoluteUrl(
      doc.metadata.image ||
        `/og/simple?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`
    ),
    url: absoluteUrl(postUrl),
    datePublished: new Date(doc.metadata.createdAt).toISOString(),
    dateModified: new Date(doc.metadata.updatedAt).toISOString(),
    author: { "@id": JSON_LD_ID.person },
    publisher: { "@id": JSON_LD_ID.person },
    mainEntityOfPage: absoluteUrl(postUrl),
    isPartOf: {
      "@type": "Blog",
      "@id": absoluteUrl("/blog"),
      name: "Blog",
      url: absoluteUrl("/blog"),
    },
  }
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const slug = (await params).slug
  const doc = getDocBySlug(slug)

  if (!doc) {
    notFound()
  }

  const toc = getTableOfContents(doc.content)

  const allDocs = getBlogPosts()
  const { previous, next } = findNeighbour(allDocs, slug)

  return (
    <>
      <JsonLdScript data={getPageJsonLd(doc)} />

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
          {
            name: doc.metadata.title,
            href: `/blog/${slug}`,
          },
        ])}
      />

      <DocKeyboardShortcuts
        previous={previous ? (`/blog/${previous.slug}` as Route) : null}
        next={next ? (`/blog/${next.slug}` as Route) : null}
      />

      <DocPageRoot>
        <DocContainer className="relative z-2 bg-background">
          <div className="flex items-center justify-between gap-4 px-4 pt-10">
            <Link href="/blog" className="faint-link plate font-mono text-sm">
              <span aria-hidden>←</span> Blog
            </Link>

            <div className="flex items-center gap-[2ch]">
              <LLMCopyButtonWithViewOptions
                markdownUrl={`/blog/${doc.slug}.mdx`}
              />

              <DocShareMenu
                title={doc.metadata.title}
                url={`/blog/${doc.slug}`}
              />
            </div>
          </div>

          <h1
            data-slot="doc-title"
            className="px-4 pt-8 text-xl font-medium text-balance text-ink"
          >
            {doc.metadata.title}
          </h1>

          <DocByline
            createdAt={doc.metadata.createdAt}
            updatedAt={doc.metadata.updatedAt}
            readingTimeMinutes={getReadingTimeMinutes(doc.content)}
          />
        </DocContainer>

        <DocGrid>
          <DocLeftCol />

          <DocContentCol className="relative z-2 bg-background">
            <Prose className="prose-sm px-(--page-padding) pt-4 [--page-padding:--spacing(4)] prose-h2:text-base prose-h2:font-medium prose-h3:text-sm prose-h3:font-medium [&_figure+p:has(>em:only-child)]:mt-2 [&_figure:has(+p>em:only-child)]:mb-2">
              <p className="text-muted-foreground">
                {doc.metadata.description}
              </p>

              <TOCInline className="lg:hidden" items={toc} />

              <div>
                <MDX code={doc.content} />
              </div>
            </Prose>

            {(previous || next) && (
              <nav
                aria-label="More posts"
                className="flex justify-between gap-4 px-4 pt-10 pb-4 font-mono text-sm"
              >
                {previous ? (
                  <Link
                    href={`/blog/${previous.slug}`}
                    className="faint-link plate"
                  >
                    <span aria-hidden>←</span> {previous.metadata.title}
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="faint-link plate text-right"
                  >
                    {next.metadata.title} <span aria-hidden>→</span>
                  </Link>
                )}
              </nav>
            )}
          </DocContentCol>

          <DocRightCol>
            <div className="sticky top-[calc(var(--doc-cols-top,0)+(--spacing(3)))] translate-x-2 opacity-0 in-data-doc-cols-ready:opacity-100">
              <TOCMinimap items={toc} />
            </div>
          </DocRightCol>
        </DocGrid>
      </DocPageRoot>
    </>
  )
}
