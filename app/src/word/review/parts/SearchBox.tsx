import { Search, X } from 'lucide-react'

import { cn } from '@/lib/utils'

/** A small search field with a clear button. */
export default function SearchBox({
  value,
  onChange,
  placeholder,
  label,
  className,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  /** What screen readers call the field. */
  label: string
  className?: string
}) {
  return (
    <label
      className={cn(
        'flex h-7 min-w-0 items-center gap-1.5 rounded-lg border border-[var(--cv-line)] bg-[var(--cv-surface)] px-2 text-[var(--cv-text-faint)] transition-colors focus-within:border-[var(--cv-line-strong)] focus-within:text-[var(--cv-text-soft)]',
        className,
      )}
    >
      <Search aria-hidden className="size-3.5 shrink-0" />
      <input
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-[13px] text-[var(--cv-text)] outline-none placeholder:text-[var(--cv-text-faint)]"
        onChange={(event) => {
          onChange(event.target.value)
        }}
        placeholder={placeholder}
        type="search"
        value={value}
      />
      {value ? (
        <button
          aria-label="Clear search"
          className="flex size-4 shrink-0 items-center justify-center rounded hover:text-[var(--cv-text)]"
          onClick={() => {
            onChange('')
          }}
          type="button"
        >
          <X className="size-3.5" />
        </button>
      ) : null}
    </label>
  )
}
