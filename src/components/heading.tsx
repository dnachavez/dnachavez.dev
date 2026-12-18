"use client"

import React from "react"

import { cn } from "@/lib/utils"

type HeadingTypes = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
type HeadingProps<T extends HeadingTypes> = React.ComponentProps<T> & {
  as?: T
}

export function Heading<T extends HeadingTypes = "h1">({
  as,
  className,
  ...props
}: HeadingProps<T>): React.ReactElement {
  const Comp = as ?? "h1"

  if (!props.id) {
    return <Comp className={className} {...props} />
  }

  return (
    <Comp className={cn("group/heading", className)} {...props}>
      <a href={`#${props.id}`} className="peer not-prose">
        {props.children}
      </a>
    </Comp>
  )
}
