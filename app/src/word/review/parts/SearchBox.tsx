import { Search, X } from 'lucide-react'

/**
 * The search field as www draws it (SEARCH_BOX_CLASS): 34px tall, 9px corners, a 14px glyph.
 * Styles in review.css, `.word-rv-search*`.
 */
export default function SearchBox({
  value,
  onChange,
  placeholder,
  label,
  grow = false,
  clearable = false,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  /** What screen readers call the field. */
  label: string
  /** Takes the row's slack, beside the filter. */
  grow?: boolean
  /** A clear button once something is typed (the first screen's search has one). */
  clearable?: boolean
}) {
  return (
    <label className="word-rv-search" data-grow={grow}>
      <Search aria-hidden />
      <input
        aria-label={label}
        onChange={(event) => {
          onChange(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) onChange('')
        }}
        placeholder={placeholder}
        type="search"
        value={value}
      />
      {clearable && value ? (
        <button
          aria-label="Clear search"
          className="word-rv-search-clear"
          onClick={() => {
            onChange('')
          }}
          type="button"
        >
          <X aria-hidden />
        </button>
      ) : null}
    </label>
  )
}
