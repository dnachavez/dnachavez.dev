import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { USER } from "@/features/portfolio/data/user"

const geistMonoRegular = readFileSync(
  join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")
)

// Hex equivalents of the light theme's --bg, --ink, --faint and --rule
// tokens in globals.css; Satori does not parse oklch().
const COLORS = {
  bg: "#faf9f6",
  ink: "#1d1b19",
  faint: "#787673",
  rule: "#e4e2de",
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const title = searchParams.get("title")
  const description = searchParams.get("description")

  return new ImageResponse(
    <div
      tw="flex h-full w-full flex-col justify-between px-20 py-18"
      style={{
        backgroundColor: COLORS.bg,
        color: COLORS.ink,
        fontFamily: "GeistMono",
        textTransform: "lowercase",
      }}
    >
      <div
        tw="flex items-center justify-between pb-8"
        style={{ fontSize: 28, borderBottom: `1px solid ${COLORS.rule}` }}
      >
        <div tw="flex">{USER.displayName}</div>
        <div tw="flex" style={{ color: COLORS.faint }}>
          dnachavez.dev
        </div>
      </div>

      <div tw="flex flex-col">
        <div
          tw="flex"
          style={{
            fontSize: 60,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          {title}
        </div>

        {description && (
          <div
            tw="mt-8 flex"
            style={{
              color: COLORS.faint,
              fontSize: 30,
              lineHeight: 1.45,
              textWrap: "balance",
            }}
          >
            {description}
          </div>
        )}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "GeistMono",
          data: geistMonoRegular,
          weight: 400,
        },
      ],
    }
  )
}
