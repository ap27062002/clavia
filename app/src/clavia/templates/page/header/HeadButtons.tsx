// SHELL — the template page header's ‹ and ×, as the Playbooks header draws them (.pbv-back, .icon-btn-canvas).

/** ‹ Back to Templates. */
export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="pbv-back" type="button" aria-label="Back to Templates" title="Back to Templates" onClick={onClick}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 3.5 5.5 8l4.5 4.5" />
      </svg>
    </button>
  )
}

/** × Close. */
export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={onClick}>
      <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  )
}
