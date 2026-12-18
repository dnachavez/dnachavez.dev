import { EmbeddingsBackdrop } from "@/components/scenes/embeddings-backdrop"
import { SiteFooterCad } from "@/components/site-footer-cad"
import { SiteHeader } from "@/components/site-header"
import { ChatProvider } from "@/features/chat/components/chat-provider"
import { HighlightOnArrival } from "@/features/chat/components/highlight-on-arrival"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    // References:
    // - https://base-ui.com/react/overview/quick-start#portals
    // - https://base-ui.com/react/overview/quick-start#ios-26-safari
    /*
      `ChatProvider` wraps the whole layout rather than the /chat page, so the
      thread survives navigating away and back.
    */
    <ChatProvider>
      <div className="group/layout relative isolate">
        {/* Clips the backdrop's stage to the page, or to the screen when the page is shorter. */}
        <div className="pointer-events-none absolute inset-0 min-h-svh overflow-hidden">
          <EmbeddingsBackdrop />
        </div>
        <SiteHeader />
        <main className="max-w-screen overflow-x-clip px-2">{children}</main>
        <SiteFooterCad />
        {/*
          Mounted here rather than on each linkable page: it is inert without a
          `?hl=` parameter, and one mount covers /experience, /projects,
          /testimonials, the homepage anchors and every blog post.
        */}
        <HighlightOnArrival />
      </div>
    </ChatProvider>
  )
}
