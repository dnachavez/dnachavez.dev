"use client"

import { usePathname } from "next/navigation"

/** The homepage profile header carries the name there, with the avatar. */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children
}
