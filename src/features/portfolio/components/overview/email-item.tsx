"use client"

import { useId } from "react"
import { copyToClipboardWithEvent } from "@/utils/copy"
import { decodeEmail } from "@/utils/string"
import { useTiks } from "@rexa-developer/tiks/react"
import { useHotkeys } from "react-hotkeys-hook"
import { toast } from "sonner"

import { trackEvent } from "@/lib/events"
import { useIsClient } from "@/hooks/use-is-client"
import { CopyButton } from "@/components/copy-button"

import {
  IntroItem,
  IntroItemContent,
  IntroItemLabel,
  IntroItemLink,
} from "./intro-item"
import { RevealEncodedTextScript } from "./reveal-encoded-text"

type EmailItemProps = {
  emailB64: string
}

export function EmailItem({ emailB64 }: EmailItemProps) {
  const id = useId()
  const isClient = useIsClient()
  const emailDecoded = decodeEmail(emailB64)

  const { success } = useTiks()

  useHotkeys("shift+e", () => {
    copyToClipboardWithEvent(emailDecoded, {
      name: "copy_email",
      properties: {
        method: "keyboard",
        key: "shift+e",
      },
    })
    success()
    toast.success("Email copied")
  })

  return (
    <IntroItem className="group">
      <IntroItemLabel>Email</IntroItemLabel>

      <IntroItemContent className="flex items-center">
        <IntroItemLink
          id={id}
          href={isClient ? `mailto:${emailDecoded}` : ""}
          suppressHydrationWarning
        >
          {isClient ? emailDecoded : ""}
        </IntroItemLink>

        <span className="ml-1 inline-flex translate-y-0.5 opacity-0 transition-opacity ease-out group-hover:opacity-100">
          <CopyButton
            className="rounded-md border-none text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
            variant="ghost"
            size="icon-xs"
            text={() => emailDecoded}
            onCopySuccess={() => {
              trackEvent({
                name: "copy_email",
                properties: {
                  method: "button",
                },
              })
            }}
          />
        </span>

        <RevealEncodedTextScript id={id} textB64={emailB64} />
      </IntroItemContent>
    </IntroItem>
  )
}
