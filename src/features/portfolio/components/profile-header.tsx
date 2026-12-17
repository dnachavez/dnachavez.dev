import { AvatarLights } from "@/features/portfolio/components/avatar-lights"
import { USER } from "@/features/portfolio/data/user"

import { AvatarLightsToggle } from "./avatar-lights-toggle"
import { FlipSentences } from "./flip-sentences"
import { PronounceMyName } from "./pronounce-my-name"
import { VerifiedIcon } from "./verified-icon"

export function ProfileHeader() {
  return (
    <div className="flex items-center gap-5 px-4 pt-10">
      <AvatarLightsToggle className="group/avatar-lights-toggle flex shrink-0 rounded-full outline-none">
        <AvatarLights
          className="size-16 ring-border ring-offset-background group-focus-visible/avatar-lights-toggle:ring-1 group-focus-visible/avatar-lights-toggle:ring-offset-2 min-[24rem]:size-16 sm:size-20"
          variants={USER.avatarVariants}
        />
      </AvatarLightsToggle>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {/* The header already shows the name in the pixel face; this is the page's h1. */}
          <h1 className="text-ink">{USER.displayName}</h1>
          <VerifiedIcon className="size-4 select-none" aria-hidden />
          {USER.namePronunciationUrl && (
            <PronounceMyName namePronunciationUrl={USER.namePronunciationUrl} />
          )}
        </div>

        <FlipSentences className="h-6">{USER.flipSentences}</FlipSentences>
      </div>
    </div>
  )
}
