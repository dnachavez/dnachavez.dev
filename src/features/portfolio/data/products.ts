import type { Product } from "../types/products"

export const PRODUCTS: Product[] = [
  {
    id: "friday",
    title: "Friday",
    link: "https://getfriday.dnachavez.dev",
    category: "Mac apps",
    platform: "macOS",
    summary:
      "A voice assistant for Mac that clicks, types, and navigates your computer.",
    description: `- A voice assistant for Mac that clicks, types, and navigates your computer.
- Guide marks the next step on screen, and Preview shows the proposed steps before Friday clicks or types anything.
- Wake detection and transcription run on the Mac. AI planning runs online.
- Requires an Apple silicon Mac with macOS 14 or later.`,
    skills: ["Swift", "Rust", "Whisper", "OpenRouter"],
  },
]
