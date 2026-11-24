import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { CheckIcon, ChevronsUpDownIcon, Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type ComboboxOption = {
  value: string
  label: string
  disabled?: boolean
  /** Why this option cannot be picked. Shown beside it and read by screen readers. */
  disabledReason?: string
}

type ComboboxProps = {
  options: ComboboxOption[]
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  /** The accessible name of the search box. */
  searchLabel: string
  /** Shown when the search finds nothing. */
  emptyText?: string
  loading?: boolean
  /** Why the whole control cannot be used now. */
  disabledReason?: string
  className?: string
  // Passed to the trigger, so Field can wire the label, error and help text.
  id?: string
  disabled?: boolean
  required?: boolean
  "aria-invalid"?: boolean
  "aria-describedby"?: string
  "aria-label"?: string
  "aria-labelledby"?: string
}

/** A select you can search. One value, picked from a list that filters as you type. */
function Combobox({
  options,
  value,
  onChange,
  placeholder = "Select",
  searchLabel,
  emptyText = "Nothing found",
  loading = false,
  disabledReason,
  className,
  id,
  disabled,
  required,
  ...aria
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((o) => o.value === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-required={required || undefined}
          disabled={disabled}
          disabledReason={disabledReason}
          className={cn("w-full min-w-0 justify-between font-normal", className)}
          {...aria}
        >
          <span className={cn("truncate", !selected && "text-[var(--cv-text-soft)]")}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronsUpDownIcon aria-hidden className="size-4 shrink-0 text-[var(--cv-text-soft)]" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-[200px] max-w-[calc(100vw-16px)] gap-0 border border-[var(--cv-line)] bg-[var(--cv-surface)] p-0 ring-0 shadow-[var(--cv-shadow-md)]"
      >
        <CommandPrimitive
          className="flex flex-col overflow-hidden rounded-lg"
          // search the words people see (each item's keywords hold its label), never the hidden value
          filter={(_value, search, keywords) => ((keywords ?? []).join(" ").toLowerCase().includes(search.toLowerCase()) ? 1 : 0)}
        >
          <CommandPrimitive.Input
            aria-label={searchLabel}
            placeholder="Search"
            className="h-9 border-0 border-b border-[var(--cv-line)] bg-transparent px-2.5 text-[length:var(--cv-font-size-md)] text-[var(--cv-text)] outline-none placeholder:text-[var(--cv-text-soft)]"
          />
          <CommandPrimitive.List className="max-h-60 overflow-y-auto p-1">
            {loading ? (
              <div role="status" className="flex items-center gap-2 px-2 py-3 text-[length:var(--cv-font-size-sm)] text-[var(--cv-text-soft)]">
                <Loader2 aria-hidden className="size-4 animate-spin" />
                Loading
              </div>
            ) : (
              <>
                <CommandPrimitive.Empty className="px-2 py-3 text-[length:var(--cv-font-size-sm)] text-[var(--cv-text-soft)]">
                  {emptyText}
                </CommandPrimitive.Empty>
                {options.map((o) => (
                  <CommandPrimitive.Item
                    key={o.value}
                    // the value keeps two options with the same label apart; the label is what you search
                    value={o.value}
                    keywords={[o.label]}
                    disabled={o.disabled || Boolean(o.disabledReason)}
                    onSelect={() => {
                      onChange(o.value)
                      setOpen(false)
                    }}
                    className="flex min-w-0 cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[length:var(--cv-font-size-md)] text-[var(--cv-text)] outline-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:text-[var(--cv-text-soft)] data-[selected=true]:bg-[var(--cv-hover)]"
                  >
                    <CheckIcon aria-hidden className={cn("size-4 shrink-0", o.value === value ? "opacity-100" : "opacity-0")} />
                    <span className="min-w-0 flex-1 truncate">{o.label}</span>
                    {o.disabledReason && (
                      <span className="shrink-0 text-[length:var(--cv-font-size-xs)] text-[var(--cv-text-soft)]">{o.disabledReason}</span>
                    )}
                  </CommandPrimitive.Item>
                ))}
              </>
            )}
          </CommandPrimitive.List>
        </CommandPrimitive>
      </PopoverContent>
    </Popover>
  )
}

export { Combobox, type ComboboxOption, type ComboboxProps }
