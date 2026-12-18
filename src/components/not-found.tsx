import Link from "next/link"

export function NotFound() {
  return (
    <div className="grid min-h-svh place-items-center px-4 font-mono text-sm">
      <div className="flex flex-col gap-2">
        <h1 className="font-normal text-ink">404</h1>
        <p className="text-faint">this page doesn&apos;t exist.</p>
        <Link href="/" className="faint-link plate w-fit">
          <span aria-hidden>←</span> home
        </Link>
      </div>
    </div>
  )
}
