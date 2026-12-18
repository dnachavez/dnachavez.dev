"use client"

import { usePathname } from "next/navigation"

/** Only the homepage gives the header name the page h1. */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children
}

export function ShowOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? children : null
}
