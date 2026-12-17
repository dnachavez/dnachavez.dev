import Link from "next/link"

import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { BackToTop } from "@/components/back-to-top"
import { DmcaIcon, GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons"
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
  const githubLink = SOCIAL.github
  const linkedinLink = SOCIAL.linkedin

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
          <dl className="flex flex-col gap-0.5 px-4 font-mono text-sm">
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
          </dl>
        </div>

        <div className="screen-line-top h-4" />

        <div className="screen-line-bottom screen-line-top flex items-center gap-2 px-4 py-3 text-muted-foreground sm:gap-3">
          <Link
            href="/"
            className="mr-auto font-pixel text-base leading-none text-ink"
          >
            {SITE_TITLE}
          </Link>

          <a
            className="flex items-center transition-[color] hover:text-foreground"
            href={xLink.href}
            target="_blank"
            rel="noopener"
            aria-label="X Profile"
          >
            <XIcon className="size-4" />
          </a>

          <Separator />

          <a
            className="flex items-center transition-[color] hover:text-foreground"
            href={githubLink.href}
            target="_blank"
            rel="noopener"
            aria-label="GitHub Profile"
          >
            <GitHubIcon className="size-4" />
          </a>

          <Separator />

          <a
            className="flex items-center transition-[color] hover:text-foreground"
            href={linkedinLink.href}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon className="size-4" />
          </a>

          <Separator />

          <a
            className="flex items-center transition-[color] hover:text-foreground"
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

          <Separator />

          <BackToTop />
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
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

function Separator() {
  return <div className="h-4 w-px self-center bg-border" />
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[12ch_minmax(0,1fr)] items-baseline gap-x-[3ch] max-sm:grid-cols-[10ch_minmax(0,1fr)] max-sm:gap-x-[2ch]">
      <dt className="text-faint">{label}</dt>
      <dd className="min-w-0 text-ink">{children}</dd>
    </div>
  )
}
