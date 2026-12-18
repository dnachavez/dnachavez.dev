import Link from "next/link"

import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { BackToTop } from "@/components/back-to-top"
import { DmcaIcon } from "@/components/icons"
import { EmbeddingsBackdrop } from "@/components/scenes/embeddings-backdrop"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { getBlogPosts } from "@/features/doc/data/documents"
import { SOCIAL } from "@/features/portfolio/data/social-links"

const INSPIRED_BY = [
  "Bartosz Jarocki",
  "Chánh Đại",
  "Tailwind CSS",
  "shadcn/ui",
  "Vercel",
  "Evil Charts",
  "Devouring Details",
  "Skiper UI",
  "Making Software",
]

const OPENPANEL_URL =
  "https://openpanel.dev?utm_source=dnachavez.dev&utm_medium=referral&utm_campaign=footer"

// Not derived from `SITE_INFO.url`: that follows `NEXT_PUBLIC_APP_URL` and
// would read `dnachavez.localhost` in dev.
const SITE_TITLE = "dnachavez.dev"

/** Footer laid out as the title block of a technical drawing. */
export function SiteFooterCad() {
  const xLink = SOCIAL.x

  const build = getBuildInfo()
  const stack = getStack()
  const postCount = getBlogPosts().length

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-bottom screen-line-top after:z-1 after:bg-border">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="mb-4 flex items-baseline justify-between gap-[3ch] px-4">
            <Link
              href="/"
              className="font-pixel text-base leading-none text-ink"
            >
              {SITE_TITLE}
            </Link>
            <BackToTop className="faint-link plate" />
          </div>

          <dl className="grid gap-x-[3ch] gap-y-0.5 px-4 font-mono text-sm sm:grid-cols-2">
            <div className="flex flex-col gap-0.5">
              <Field label="Crafted by">
                <a
                  className="link-underline"
                  href={xLink.href}
                  target="_blank"
                  rel="noopener"
                >
                  {xLink.handle}
                </a>
              </Field>

              <Field label="Build">
                <BuildValue build={build} />
              </Field>

              <Field label="Date">
                <time dateTime={build.date}>{build.date}</time>
              </Field>

              <Field label="Writing">
                <Link className="link-underline" href="/blog">
                  {postCount} {postCount === 1 ? "post" : "posts"}
                </Link>
              </Field>

              <Field label="Deployed on">Vercel</Field>

              <Field label="Source code">
                <a
                  className="link-underline"
                  href={SOURCE_CODE_GITHUB_URL}
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </Field>

              <Field label="License">
                <a
                  className="link-underline"
                  href={LICENSE.url}
                  target="_blank"
                  rel="noopener"
                >
                  {LICENSE.name}
                </a>
              </Field>

              <Field label="Typeface">Geist Mono, Geist Pixel</Field>

              <Field label="Stack">
                <ul className="flex flex-col gap-0.5">
                  {stack.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </Field>
            </div>

            <div className="flex flex-col gap-0.5">
              <Field label="Analytics">
                <ul className="flex flex-col gap-0.5">
                  <li>
                    <a
                      className="link-underline"
                      href={OPENPANEL_URL}
                      target="_blank"
                      rel="noopener"
                    >
                      OpenPanel
                    </a>
                  </li>
                  <li>PostHog</li>
                </ul>
              </Field>

              {/* A badge has no text baseline, so this row centers on the line box. */}
              <Field label="Protected by" className="items-center">
                <a
                  className="flex h-5 items-center text-faint transition-[color] hover:text-ink"
                  href={
                    process.env.NEXT_PUBLIC_DMCA_URL ||
                    "https://www.dmca.com/ProtectionPro.aspx"
                  }
                  target="_blank"
                  rel="noopener"
                  aria-label="DMCA.com Protection Status"
                >
                  <DmcaIcon className="h-4 w-auto" />
                </a>
              </Field>

              <Field label="Inspired by">
                <ol className="flex flex-col gap-0.5">
                  {INSPIRED_BY.map((name, index) => (
                    <li className="flex gap-2" key={name}>
                      {/* Hidden: the list element already conveys the position. */}
                      <span
                        className="font-mono text-muted-foreground/80"
                        aria-hidden
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {name}
                    </li>
                  ))}
                </ol>
              </Field>
            </div>
          </dl>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <EmbeddingsBackdrop className="backdrop-bottom" />
        </div>
        {/* Raised above the backdrop (z-index 1) so the cloud does not show through the letters. */}
        <div className="relative z-2">
          <SiteFooterInteractiveLogotype />
        </div>
        {/* Room for the bottom nav and its fade, which only phones get. */}
        <div className="h-(--fade-bottom-height) sm:hidden" />
        <div className="pb-[env(safe-area-inset-bottom,0)] sm:hidden" />
      </div>
    </footer>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">unavailable</span>
  }

  return (
    <>
      {build.commitUrl ? (
        <a
          className="link-underline"
          href={build.commitUrl}
          target="_blank"
          rel="noopener"
        >
          {build.commitShortSha}
        </a>
      ) : (
        build.commitShortSha
      )}

      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
  )
}

function Field({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[12ch_minmax(0,1fr)] items-baseline gap-x-[3ch] max-sm:grid-cols-[10ch_minmax(0,1fr)] max-sm:gap-x-[2ch]",
        className
      )}
    >
      <dt className="text-faint">{label}</dt>
      <dd className="min-w-0 text-ink">{children}</dd>
    </div>
  )
}
