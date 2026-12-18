// Adapted from https://github.com/BartoszJarocki/jarocki.me
// Copyright (c) 2022 Bartosz Jarocki, MIT License

import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react"
import type { Route } from "next"
import Link from "next/link"

import { cn } from "@/lib/utils"

type Tone = "ink" | "body" | "faint"

const TONE_CLASS: Record<Tone, string> = {
  ink: "text-ink",
  body: "text-body",
  faint: "text-faint",
}

export function ExternalLink({
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}

export function IndexList({
  lead,
  leadMobile,
  children,
}: {
  /** Width of the lead column, e.g. `14ch`. */
  lead?: string
  leadMobile?: string
  children: ReactNode
}) {
  const columns = { "--c1": lead, "--c1m": leadMobile } as CSSProperties
  return <ul style={columns}>{children}</ul>
}

// Only ink keeps 4.5:1 over the backdrop, so body and faint text sit on a plate that hugs the text.
function Cell({
  tone,
  className,
  children,
}: {
  tone: Tone
  className?: string
  children: ReactNode
}) {
  return (
    <span className={cn(TONE_CLASS[tone], className)}>
      {tone === "ink" ? (
        children
      ) : (
        <span className="plate-inline">{children}</span>
      )}
    </span>
  )
}

export function IndexRow({
  href,
  external,
  lead,
  main,
  sub,
  trail,
  leadTone = "faint",
  mainTone = "ink",
  clip,
  stackTrail,
  download,
  indent,
  id,
}: {
  href?: string
  external?: boolean
  lead: ReactNode
  main: ReactNode
  /** Second line under `main`. */
  sub?: ReactNode
  trail?: ReactNode
  leadTone?: Tone
  mainTone?: Tone
  clip?: boolean
  stackTrail?: boolean
  download?: boolean
  /** Leaves room for the toggle marker of neighbouring IndexDisclosure rows. */
  indent?: boolean
  id?: string
}) {
  const cells = (
    <>
      <Cell tone={leadTone}>
        {indent && <span className="inline-block w-[2ch]" aria-hidden />}
        {lead}
      </Cell>
      <Cell tone={mainTone} className={clip ? "index-clip" : undefined}>
        {main}
      </Cell>
      {trail && (
        <Cell
          tone="faint"
          className={cn("index-trail", stackTrail && "index-trail-stack")}
        >
          {trail}
        </Cell>
      )}
      {sub && (
        <Cell tone="body" className="col-start-2 col-end-[-1]">
          {sub}
        </Cell>
      )}
    </>
  )

  if (href && external) {
    return (
      <li id={id} className={id ? "scroll-mt-14" : undefined}>
        <ExternalLink href={href} className="index-row">
          {cells}
        </ExternalLink>
      </li>
    )
  }

  if (href && download) {
    return (
      <li id={id} className={id ? "scroll-mt-14" : undefined}>
        <a href={href} download className="index-row">
          {cells}
        </a>
      </li>
    )
  }

  return (
    <li id={id} className={id ? "scroll-mt-14" : undefined}>
      {href ? (
        <Link href={href as Route} className="index-row">
          {cells}
        </Link>
      ) : (
        <div className="index-row">{cells}</div>
      )}
    </li>
  )
}

/** Faint "more" link that sits at the end of a homepage section. */
export function IndexMore({
  href,
  children,
}: {
  href: Route
  children: ReactNode
}) {
  return (
    <div className="mt-3 flex justify-end px-4">
      <Link href={href} className="faint-link plate">
        {children} <span aria-hidden>→</span>
      </Link>
    </div>
  )
}

/** Index row that toggles a detail block aligned under its main column. */
export function IndexDisclosure({
  id,
  lead,
  main,
  sub,
  trail,
  defaultOpen,
  alignDetail = "main",
  children,
}: {
  id?: string
  lead: ReactNode
  main: ReactNode
  /** Second line under `main`, shown while collapsed too. */
  sub?: ReactNode
  trail?: ReactNode
  defaultOpen?: boolean
  /** Start the detail under the main column, or under the lead past its marker. */
  alignDetail?: "main" | "lead"
  children: ReactNode
}) {
  return (
    <li id={id} className="scroll-mt-14">
      <details className="group/disclosure" open={defaultOpen}>
        <summary className="index-row">
          <span className="text-faint">
            <span className="plate-inline">
              <span aria-hidden className="group-open/disclosure:hidden">
                +
              </span>
              <span aria-hidden className="hidden group-open/disclosure:inline">
                −
              </span>{" "}
              {lead}
            </span>
          </span>
          <span className="index-clip text-ink">{main}</span>
          {trail && (
            <span
              className={cn(
                "index-trail index-trail-stack text-faint",
                alignDetail === "lead" &&
                  "max-sm:col-span-full max-sm:col-start-1 max-sm:pl-[2ch]"
              )}
            >
              <span className="plate-inline">{trail}</span>
            </span>
          )}
          {sub && (
            <span className="col-start-2 col-end-[-1] text-body">
              <span className="plate-inline">{sub}</span>
            </span>
          )}
        </summary>

        <div className="index-row pt-1 pb-3">
          <div
            className={
              alignDetail === "lead"
                ? "col-start-1 col-end-[-1] pl-[2ch]"
                : "col-start-2 col-end-[-1]"
            }
          >
            {children}
          </div>
        </div>
      </details>
    </li>
  )
}
