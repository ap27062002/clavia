import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot, Tooltip as TooltipPrimitive } from "radix-ui"

import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { testId } from "@/lib/testId"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-busy:cursor-wait aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Shows a spinner, sets aria-busy and ignores presses until it is false again. */
    loading?: boolean
    /**
     * Why the button cannot be used now. The button stays focusable, ignores presses and
     * Enter/Space, and gives this in a tooltip and to screen readers. Prefer it to `disabled`,
     * which hides the reason. With `asChild`, the child's own handlers still run: give the
     * reason to a plain Button instead.
     */
    disabledReason?: string
    /** A short hint shown on hover and focus. IconButton puts its label here. */
    tooltip?: string
  }

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  disabledReason,
  tooltip,
  children,
  onClick,
  onPointerDown,
  onKeyDown,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  const reasonId = React.useId()
  const blocked = loading || Boolean(disabledReason)
  const hint = disabledReason ?? tooltip
  // always controlled: a tooltip that went uncontrolled and back would reopen with stale state
  const [tipOpen, setTipOpen] = React.useState(false)

  // The tooltip is always mounted, open or not, so the button is the same element whether or
  // not it has a reason: a reason that comes and goes never drops the keyboard focus.
  return (
    <TooltipPrimitive.Provider delayDuration={0}>
      <Tooltip open={Boolean(hint) && tipOpen} onOpenChange={setTipOpen}>
        <TooltipTrigger asChild>
          <Comp
            data-slot="button"
            data-variant={variant}
            data-size={size}
            // fallback only — BEFORE the spread, so a call-site data-test-id wins
            data-test-id={testId("button", children, props["aria-label"])}
            {...props}
            className={cn(buttonVariants({ variant, size, className }))}
            aria-disabled={disabledReason ? true : props["aria-disabled"]}
            aria-busy={loading || undefined}
            // set only with a reason; otherwise the tooltip's own description is left in place
            {...(disabledReason ? { "aria-describedby": [reasonId, props["aria-describedby"]].filter(Boolean).join(" ") } : {})}
            // a tooltip that only repeats the name is not read a second time as the description
            {...(!disabledReason && tooltip === props["aria-label"] ? { "aria-describedby": props["aria-describedby"] } : {})}
            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
              if (blocked) return event.preventDefault()
              onClick?.(event)
            }}
            onPointerDown={(event: React.PointerEvent<HTMLButtonElement>) => {
              if (blocked) return event.preventDefault()
              onPointerDown?.(event)
            }}
            onKeyDown={(event: React.KeyboardEvent<HTMLButtonElement>) => {
              if (blocked && (event.key === "Enter" || event.key === " ")) return event.preventDefault()
              onKeyDown?.(event)
            }}
          >
            {asChild ? (
              children
            ) : (
              <>
                {loading && <Loader2 aria-hidden className="animate-spin" />}
                {children}
              </>
            )}
          </Comp>
        </TooltipTrigger>
        <TooltipContent>{hint}</TooltipContent>
      </Tooltip>
      {/* beside the button, not in it, so it is read once, as the description, never as the name */}
      {disabledReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
    </TooltipPrimitive.Provider>
  )
}

export { Button, buttonVariants, type ButtonProps }
