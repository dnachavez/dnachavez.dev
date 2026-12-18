import type { Route } from "next"
import Link from "next/link"

import { cn } from "@/lib/utils"

/** Section page heading, styled like a homepage panel header. */
export function PageHeading({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading"
      className={cn("flex items-center gap-2 px-4 pt-10", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function PageHeadingBackLink({
  href,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "href" | "children"> & {
  href: Route
  label: string
}) {
  return (
    <Link
      data-slot="page-heading-back-link"
      href={href}
      className={cn("faint-link plate font-mono text-sm", className)}
      aria-label={label}
      title={label}
      {...props}
    >
      <span aria-hidden>←</span>
    </Link>
  )
}

export function PageHeadingTagline({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading-tagline"
      className={cn("plate w-fit font-mono text-sm/none text-faint", className)}
      {...props}
    />
  )
}

export function PageHeadingTitle({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-heading-title"
      className={cn(
        "plate w-fit font-mono text-sm font-normal text-faint",
        className
      )}
      {...props}
    />
  )
}

export function PageHeadingDescription({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="page-heading-description"
      className={cn("text-sm text-balance text-body", className)}
      {...props}
    >
      {/* Keeps body text legible where the backdrop crosses it. */}
      <span className="plate-inline">{children}</span>
    </p>
  )
}
