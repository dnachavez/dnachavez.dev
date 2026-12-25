import type { Metadata } from "next"
import type { ItemList, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { X_HANDLE } from "@/config/site"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { baseOpenGraph } from "@/lib/metadata"
import { absoluteUrl } from "@/lib/utils"
import {
  PageHeading,
  PageHeadingBackLink,
  PageHeadingTitle,
} from "@/components/page-heading"
import { ProductList } from "@/features/portfolio/components/products"
import { PRODUCTS } from "@/features/portfolio/data/products"

const title = "Products"
const description =
  "Products by Dan Chavez, a senior full stack and AI engineer in Cebu City, Philippines, starting with Friday, a voice assistant for Mac."

/** Short enough to stay legible on a 1200x630 card. */
const tagline = "Software I build and ship."

const ogImage = `/og/simple?title=${encodeURIComponent(title)}&description=${encodeURIComponent(tagline)}`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    ...baseOpenGraph,
    url: "/products",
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

function getProductsJsonLd(): WithContext<ItemList> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": absoluteUrl("/products"),
    name: `${title} — Dan Chavez`,
    description,
    url: absoluteUrl("/products"),
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      item: {
        "@type": "SoftwareApplication" as const,
        name: product.title,
        description: product.summary,
        url: product.link,
        operatingSystem: product.platform,
        author: { "@id": JSON_LD_ID.person },
      },
    })),
  }
}

export default function Page() {
  return (
    <>
      <JsonLdScript data={getProductsJsonLd()} />

      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: title,
            href: "/products",
          },
        ])}
      />

      <div className="min-h-svh">
        <div className="relative z-2 bg-background pb-4">
          <PageHeading>
            <PageHeadingBackLink href="/" label="Home" />
            <PageHeadingTitle>{title}</PageHeadingTitle>
          </PageHeading>

          <div className="px-4 pt-8">
            <ProductList products={PRODUCTS} />
          </div>
        </div>
      </div>
    </>
  )
}
