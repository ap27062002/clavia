import * as React from "react"
import { ChevronsLeft, ChevronsRight, Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { IconButton } from "@/components/ui/icon-button"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type RailItem = {
  id: string
  label: string
  icon: React.ReactNode
  /** With an href the item is a real link. Without one it is a button. */
  href?: string
  /** Runs on click. For a link in a single-page app, call `event.preventDefault()` and navigate. */
  onSelect?: (event: React.MouseEvent<HTMLElement>) => void
  current?: boolean
}

type RailProps = {
  brand: React.ReactNode
  items: RailItem[]
  /** Sits at the bottom, for example the signed-in person. */
  footer?: React.ReactNode
  collapsed: boolean
  onToggleCollapsed: () => void
  className?: string
}

const iconButtonOnRail =
  "text-[var(--cv-rail-text-soft)] hover:bg-[var(--cv-rail-hover)] hover:text-[var(--cv-rail-text)] aria-expanded:bg-[var(--cv-rail-hover)] focus-visible:border-transparent focus-visible:ring-[var(--cv-rail-text-soft)]/60"

const itemClass =
  "flex w-full items-center gap-3.5 rounded-[var(--cv-radius)] px-2 py-2 text-left text-[length:var(--cv-font-size-md)] whitespace-nowrap " +
  "text-[var(--cv-rail-text-soft)] outline-none transition-colors duration-[var(--cv-fast)] " +
  "hover:bg-[var(--cv-rail-hover)] hover:text-[var(--cv-rail-text)] active:bg-[var(--cv-rail-active)] " +
  "aria-[current=page]:bg-[var(--cv-rail-active)] aria-[current=page]:text-[var(--cv-cream)] " +
  "focus-visible:outline-[length:var(--cv-focus-ring-width)] focus-visible:outline-solid focus-visible:outline-[var(--cv-cream)] focus-visible:-outline-offset-2"

function RailItemRow({ item, collapsed, onPick }: { item: RailItem; collapsed: boolean; onPick?: () => void }) {
  const content = (
    <>
      <span aria-hidden className="grid size-5 flex-none place-items-center [&_svg]:size-4">
        {item.icon}
      </span>
      <span className={cn("min-w-0 flex-1 truncate", collapsed && "sr-only")}>{item.label}</span>
    </>
  )
  const shared = {
    className: itemClass,
    "aria-current": item.current ? ("page" as const) : undefined,
    "aria-label": collapsed ? item.label : undefined,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      item.onSelect?.(event)
      onPick?.()
    },
  }
  const element = item.href ? (
    <a href={item.href} {...shared}>
      {content}
    </a>
  ) : (
    <button type="button" {...shared}>
      {content}
    </button>
  )
  if (!collapsed) return <li>{element}</li>
  return (
    <li>
      <Tooltip>
        <TooltipTrigger asChild>{element}</TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
    </li>
  )
}

function RailList({ items, collapsed, onPick }: { items: RailItem[]; collapsed: boolean; onPick?: () => void }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-[3px] p-0">
      {items.map((item) => (
        <RailItemRow key={item.id} item={item} collapsed={collapsed} onPick={onPick} />
      ))}
    </ul>
  )
}

/**
 * The dark side menu. From 768 px wide it sits beside the page and folds to icons. Below that it
 * is a slim top bar with a menu button, and the items open in a Sheet.
 */
function Rail({ brand, items, footer, collapsed, onToggleCollapsed, className }: RailProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  // The menu button is not the Sheet's own trigger, so the Sheet cannot find it on close
  const menuButton = React.useRef<HTMLButtonElement>(null)
  const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar"

  return (
    <>
      <div
        data-slot="rail-bar"
        className="flex flex-none items-center gap-2 border-b border-[var(--cv-rail-line)] bg-[var(--cv-rail-bg)] px-3 py-2 text-[var(--cv-rail-text)] md:hidden"
      >
        <IconButton
          ref={menuButton}
          label="Open menu"
          icon={<Menu />}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className={iconButtonOnRail}
          onClick={() => setMenuOpen(true)}
        />
        <div className="min-w-0 flex-1 overflow-hidden">{brand}</div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            menuButton.current?.focus()
          }}
          className="gap-0 border-[var(--cv-rail-line)] bg-[var(--cv-rail-bg)] p-0 text-[var(--cv-rail-text)] data-[side=left]:w-72 md:hidden"
        >
          <SheetHeader className="flex-row items-center justify-between gap-2 p-3 pe-3">
            <SheetTitle className="sr-only">Main menu</SheetTitle>
            <SheetDescription className="sr-only">Pages in the app</SheetDescription>
            <div className="min-w-0 flex-1 overflow-hidden">{brand}</div>
            <IconButton label="Close menu" icon={<ChevronsLeft />} className={iconButtonOnRail} onClick={() => setMenuOpen(false)} />
          </SheetHeader>
          <SheetBody className="gap-0 px-3 pb-3">
            <nav aria-label="Main">
              <RailList items={items} collapsed={false} onPick={() => setMenuOpen(false)} />
            </nav>
          </SheetBody>
          {footer && <div className="border-t border-[var(--cv-rail-line)] p-3">{footer}</div>}
        </SheetContent>
      </Sheet>

      <nav
        aria-label="Main"
        data-slot="rail"
        data-collapsed={collapsed}
        className={cn(
          "hidden min-h-0 flex-none flex-col overflow-x-hidden bg-[var(--cv-rail-bg)] text-[var(--cv-rail-text)] md:flex",
          "w-[var(--cv-rail-w)] transition-[width] duration-[var(--cv-slow)] ease-[var(--cv-ease)] data-[collapsed=true]:w-14",
          className
        )}
      >
        <div className="flex flex-none items-center justify-between gap-2 py-3.5 ps-[15px] pe-3 data-[collapsed=true]:flex-col data-[collapsed=true]:p-3" data-collapsed={collapsed}>
          <div className={cn("min-w-0 overflow-hidden", collapsed ? "w-7" : "flex-1")}>{brand}</div>
          <IconButton
            label={toggleLabel}
            icon={collapsed ? <ChevronsRight /> : <ChevronsLeft />}
            size="sm"
            className={iconButtonOnRail}
            onClick={onToggleCollapsed}
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-[var(--cv-rail-pad)] pb-3 [scrollbar-width:none]">
          <RailList items={items} collapsed={collapsed} />
        </div>
        {footer && <div className="flex-none overflow-hidden border-t border-[var(--cv-rail-line)] p-3">{footer}</div>}
      </nav>
    </>
  )
}

export { Rail, type RailItem, type RailProps }
