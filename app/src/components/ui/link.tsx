import * as React from "react"
import { ExternalLink } from "lucide-react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

type LinkProps = React.ComponentProps<"a"> & {
  tone?: "link" | "inherit"
} & (
    | {
        /** Opens in a new tab, and says so to screen readers. */
        external?: boolean
        asChild?: false
      }
    | {
        /** Pass the router's own link as the child, so this part never needs the router. A router link stays in the app, so it is never external. */
        asChild: true
        external?: never
      }
  )

/** A link in the link colour, underlined on hover and with a visible focus ring. */
function Link({ external = false, tone = "link", asChild = false, className, children, ...props }: LinkProps) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      className={cn(
        "inline-flex items-center gap-1 rounded-sm underline-offset-4 outline-none hover:underline",
        "focus-visible:outline-[length:var(--cv-focus-ring-width)] focus-visible:outline-offset-2 focus-visible:outline-[var(--cv-focus-ring)] focus-visible:outline-solid",
        tone === "link" ? "text-[var(--cv-link)]" : "text-inherit",
        className
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          {external && (
            <>
              <ExternalLink aria-hidden className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </>
          )}
        </>
      )}
    </Comp>
  )
}

export { Link, type LinkProps }
