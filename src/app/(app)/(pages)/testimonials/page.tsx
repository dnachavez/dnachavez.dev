import type { Metadata } from "next"

import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { baseOpenGraph } from "@/lib/metadata"
import {
  PageHeading,
  PageHeadingBackLink,
  PageHeadingTitle,
} from "@/components/page-heading"
import { TestimonialList } from "@/features/portfolio/components/testimonials"
import {
  TESTIMONIALS_1,
  TESTIMONIALS_2,
} from "@/features/portfolio/data/testimonials"

const title = "Testimonials"
const description =
  "What clients and colleagues say about working with Dan Chavez on full stack, AI, and voice AI projects."

/** Short enough to stay legible on a 1200x630 card, unlike the meta description. */
const tagline = "Trusted by clients."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(tagline)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/testimonials",
  },
  openGraph: {
    ...baseOpenGraph,
    url: "/testimonials",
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

const TESTIMONIALS = [...TESTIMONIALS_1, ...TESTIMONIALS_2].sort(
  (a, b) => Number(a.order ?? 999) - Number(b.order ?? 999)
)

export default function TestimonialsPage() {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Testimonials",
            href: "/testimonials",
          },
        ])}
      />

      <div className="min-h-svh">
        <div className="relative z-2 bg-background pb-4">
          <PageHeading>
            <PageHeadingBackLink href="/">Home</PageHeadingBackLink>
            <PageHeadingTitle>Trusted by clients</PageHeadingTitle>
          </PageHeading>

          <div className="px-4 pt-4">
            <TestimonialList items={TESTIMONIALS} />
          </div>
        </div>
      </div>
    </>
  )
}
