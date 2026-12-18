import { cn } from "@/lib/utils"

export function IntroItem({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-[12ch_minmax(0,1fr)] items-baseline gap-x-[3ch] font-mono text-sm text-ink max-sm:grid-cols-[10ch_minmax(0,1fr)] max-sm:gap-x-[2ch]",
        className
      )}
      {...props}
    />
  )
}

export function IntroItemLabel({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span className={cn("text-faint", className)} {...props}>
      <span className="plate-inline">{children}</span>
    </span>
  )
}

export function IntroItemContent({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return <p className={cn("text-balance", className)} {...props} />
}

export function IntroItemLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("text-link", className)}
      target="_blank"
      rel="noopener"
      {...props}
    />
  )
}
