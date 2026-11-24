import * as React from "react"

import { cn } from "@/lib/utils"

type AppShellProps = {
  /** The side menu. Put a `Rail` here. */
  rail: React.ReactNode
  /** A panel beside the page, such as a `SidePanel`. It scrolls on its own. */
  panel?: React.ReactNode
  /** The page. It scrolls on its own. */
  children: React.ReactNode
  className?: string
}

/** The whole screen: menu on the left, the page next to it, and an optional panel on the right. */
function AppShell({ rail, panel, children, className }: AppShellProps) {
  const mainRef = React.useRef<HTMLElement>(null)
  const contentId = React.useId()
  return (
    <div
      data-slot="app-shell"
      className={cn("flex h-dvh min-h-0 flex-col overflow-hidden bg-[var(--cv-bg)] text-[var(--cv-text)] md:flex-row", className)}
    >
      <a
        href={`#${contentId}`}
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only rounded-[var(--cv-radius)] bg-[var(--cv-primary)] px-3 py-2 text-[length:var(--cv-font-size-md)] text-[var(--cv-on-primary)] focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[var(--cv-z-toast)] focus-visible:outline-[length:var(--cv-focus-ring-width)] focus-visible:outline-offset-2 focus-visible:outline-[var(--cv-focus-ring)] focus-visible:outline-solid"
      >
        Skip to content
      </a>
      {rail}
      <main ref={mainRef} id={contentId} tabIndex={-1} className="min-h-0 min-w-0 flex-1 overflow-y-auto outline-none">
        {children}
      </main>
      {panel}
    </div>
  )
}

export { AppShell, type AppShellProps }
