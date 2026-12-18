"use client"

import { usePathname } from "next/navigation"

/** The homepage swaps the plain name for the profile, avatar and all. */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children
}

export function ShowOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? children : null
}
