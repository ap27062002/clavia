import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { IconButton } from "@/components/ui/icon-button"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { HStack } from "@/components/ui/stack"
import { Heading } from "@/components/ui/text"
import { useMediaQuery } from "@/lib/useMediaQuery"

type SidePanelProps = {
  title: string
  onClose: () => void
  /** Buttons in the header, left of the close button. */
  actions?: React.ReactNode
  children: React.ReactNode
  width?: "sm" | "md" | "lg"
  className?: string
}

const widths = { sm: "w-80", md: "w-[25rem]", lg: "w-[32.5rem]" } as const

/**
 * A panel beside the page. It is not a modal: the page behind it stays usable.
 * Below 768 px wide there is no room beside the page, so it opens as a Sheet instead.
 */
function SidePanel({ title, onClose, actions, children, width = "md", className }: SidePanelProps) {
  const narrow = useMediaQuery("(width < 48rem)")
  // Whatever had focus when the panel opened gets it back when the narrow Sheet closes
  const opener = React.useRef<Element | null>(null)
  React.useEffect(() => {
    opener.current = document.activeElement
  }, [])
  const closeButton = <IconButton label={`Close ${title}`} icon={<X />} size="sm" onClick={onClose} />
  const heading = (
    <Heading as="div" level={4} title={title} className="min-w-0 flex-1 truncate">
      {title}
    </Heading>
  )

  if (narrow) {
    return (
      <Sheet open onOpenChange={(open) => !open && onClose()}>
        <SheetContent
          side="right"
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (opener.current instanceof HTMLElement) opener.current.focus()
          }}
          className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-none">
          <SheetHeader className="flex-row items-center gap-2 border-b border-[var(--cv-line)] px-4 py-3 pe-4">
            <SheetTitle className="min-w-0 flex-1 truncate" title={title}>
              {title}
            </SheetTitle>
            <SheetDescription className="sr-only">{title} panel</SheetDescription>
            {actions}
            {closeButton}
          </SheetHeader>
          <SheetBody className="gap-0 p-4">{children}</SheetBody>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <aside
      aria-label={title}
      data-slot="side-panel"
      className={cn(
        "flex min-h-0 max-w-full flex-none flex-col border-s border-[var(--cv-line)] bg-[var(--cv-surface)]",
        widths[width],
        className
      )}
    >
      <HStack gap={2} className="flex-none border-b border-[var(--cv-line)] px-4 py-3">
        {heading}
        {actions}
        {closeButton}
      </HStack>
      <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
    </aside>
  )
}

export { SidePanel, type SidePanelProps }
