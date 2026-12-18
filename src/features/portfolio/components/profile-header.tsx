import Link from "next/link"

import { AvatarLights } from "@/features/portfolio/components/avatar-lights"
import { USER } from "@/features/portfolio/data/user"

import { AvatarLightsToggle } from "./avatar-lights-toggle"
import { FlipSentences } from "./flip-sentences"
import { PronounceMyName } from "./pronounce-my-name"
import { VerifiedIcon } from "./verified-icon"

export function ProfileHeader({
  nameAs: Name = "h1",
}: {
  // Sub-pages carry their own h1.
  nameAs?: "h1" | "p"
}) {
  return (
    <div className="flex shrink-0 items-center gap-4">
      <AvatarLightsToggle className="group/avatar-lights-toggle flex shrink-0 rounded-full outline-none">
        <AvatarLights
          className="size-14 ring-border ring-offset-background group-focus-visible/avatar-lights-toggle:ring-1 group-focus-visible/avatar-lights-toggle:ring-offset-2 min-[24rem]:size-14 sm:size-14"
          variants={USER.avatarVariants}
        />
      </AvatarLightsToggle>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <Name className="font-pixel text-[22px] leading-none whitespace-nowrap text-ink">
            <Link href="/">{USER.displayName}</Link>
          </Name>
          <VerifiedIcon className="size-4 shrink-0 select-none" aria-hidden />
          {USER.namePronunciationUrl && (
            <PronounceMyName namePronunciationUrl={USER.namePronunciationUrl} />
          )}
        </div>

        <FlipSentences className="mt-1 h-6">{USER.flipSentences}</FlipSentences>
      </div>
    </div>
  )
}
