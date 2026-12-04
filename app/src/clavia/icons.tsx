// Icons from the Clavia reference app: the rail glyphs (src/sprite.html) and the
// small inline marks the list pages draw (status, sort arrow, more, search, the
// upload clip). Paths are copied as-is so the strokes match the reference.
import type { ReactNode } from 'react'

const NAV_PATHS: Record<string, { viewBox: string; body: ReactNode }> = {
  plus: { viewBox: '0 0 16 16', body: <path d="M8 3V13M3 8H13" /> },
  playbooks: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M8 4.2C6.8 3 5 2.6 2 2.8V12.6C5 12.4 6.8 12.8 8 14C9.2 12.8 11 12.4 14 12.6V2.8C11 2.6 9.2 3 8 4.2Z" />
        <path d="M8 4.2V14" />
      </>
    ),
  },
  templates: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M9.4 1.6H4.2C3.31634 1.6 2.6 2.31634 2.6 3.2V12.8C2.6 13.6837 3.31634 14.4 4.2 14.4H11.8C12.6837 14.4 13.4 13.6837 13.4 12.8V5.6L9.4 1.6Z" />
        <path d="M9.4 1.6V5.6H13.4" />
      </>
    ),
  },
  intake: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M4 1.625H12C13.3117 1.625 14.375 2.68832 14.375 4V12C14.375 13.3117 13.3117 14.375 12 14.375H4C2.68832 14.375 1.625 13.3117 1.625 12V4C1.625 2.68832 2.68832 1.625 4 1.625Z" />
        <path d="M1.625 9.625H4.625L5.875 11.375H10.125L11.375 9.625H14.375" />
        <path d="M8 3.875V7.625M6.25 5.875L8 7.625L9.75 5.875" />
      </>
    ),
  },
  agents: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <circle cx="8.125" cy="8.125" r="7.5" />
        <path d="M8.125 4.325C8.422 6.463 9.787 7.828 11.925 8.125C9.787 8.422 8.422 9.787 8.125 11.925C7.828 9.787 6.463 8.422 4.325 8.125C6.463 7.828 7.828 6.463 8.125 4.325Z" />
      </>
    ),
  },
  vault: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <rect x="1.625" y="1.625" width="12.75" height="11.5" rx="2.25" />
        <circle cx="8" cy="7.375" r="2.5" />
        <path d="M8 4.875V5.9M8 8.85V9.875M4.25 13.125V14.375M11.75 13.125V14.375" />
      </>
    ),
  },
  requests: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M14.375 8.625H10.875L9.625 10.625H6.375L5.125 8.625H1.625" />
        <path d="M3.78 3.03L1.625 8.625V12.375C1.625 13.4796 2.52043 14.375 3.625 14.375H12.375C13.4796 14.375 14.375 13.4796 14.375 12.375V8.625L12.22 3.03C11.9938 2.44265 11.4289 2.05473 10.7995 2.0547H5.2005C4.57113 2.05473 4.00623 2.44265 3.78 3.03Z" />
      </>
    ),
  },
  // the Review Tables rail glyph, copied off the reference's sprite (sprite.html, i-review-tables):
  // a sheet with its header and two columns
  'review-tables': {
    viewBox: '0 0 16 16',
    body: (
      <>
        <rect x="2" y="2.5" width="12" height="11" rx="1.6" />
        <path d="M2 6h12M2 9.5h12M6 6v7.5" />
      </>
    ),
  },
  projects: {
    viewBox: '0 0 16 16',
    body: (
      <path
        transform="translate(0 0.75)"
        d="M8.875 3.625L8.03834 1.95169C7.79755 1.4701 7.67715 1.2293 7.49753 1.05337C7.33868 0.897798 7.14724 0.77948 6.93706 0.706982C6.69937 0.625 6.43016 0.625 5.89172 0.625H3.025C2.18492 0.625 1.76488 0.625 1.44401 0.78849C1.16177 0.9323 0.9323 1.16177 0.78849 1.44401C0.625 1.76488 0.625 2.18492 0.625 3.025V3.625M0.625 3.625H12.025C13.2851 3.625 13.9152 3.625 14.3965 3.87024C14.8198 4.08595 15.164 4.43016 15.3798 4.85352C15.625 5.33482 15.625 5.96488 15.625 7.225V10.525C15.625 11.7851 15.625 12.4152 15.3798 12.8965C15.164 13.3198 14.8198 13.664 14.3965 13.8798C13.9152 14.125 13.2851 14.125 12.025 14.125H4.225C2.96488 14.125 2.33482 14.125 1.85352 13.8798C1.43016 13.664 1.08595 13.3198 0.870235 12.8965C0.625 12.4152 0.625 11.7851 0.625 10.525V3.625Z"
      />
    ),
  },
  // the admin shield from the reference's member roles (settings-members.js), redrawn at 16
  shield: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M8 1.6 2.9 3.5v3.8c0 3.1 2.1 5.7 5.1 6.8 3-1.1 5.1-3.7 5.1-6.8V3.5z" />
        <path d="m5.9 7.9 1.5 1.5 2.8-2.9" />
      </>
    ),
  },
  // the reference's account card rows (app.js GLYPHS gear and out)
  settings: {
    viewBox: '0 0 24 24',
    body: (
      <g strokeWidth={1.8}>
        <path d="M4 8h9" />
        <path d="M17 8h3" />
        <circle cx="15" cy="8" r="2.2" />
        <path d="M4 16h3" />
        <path d="M11 16h9" />
        <circle cx="9" cy="16" r="2.2" />
      </g>
    ),
  },
  // a cog, for Settings in the account menu (LB-652)
  gear: {
    viewBox: '0 0 24 24',
    body: (
      <g strokeWidth={1.7}>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </g>
    ),
  },
  signOut: {
    viewBox: '0 0 24 24',
    body: (
      <g strokeWidth={1.8}>
        <path d="M15.5 20.5H6.5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h9" />
        <path d="M15.5 16l4.5-4-4.5-4" />
        <path d="M20 12H9.5" />
      </g>
    ),
  },
  collapse: {
    viewBox: '0 0 20 20',
    body: (
      <path d="M7.5 2.5V17.5M6.5 2.5H13.5C14.9001 2.5 15.6002 2.5 16.135 2.77248C16.6054 3.01217 16.9878 3.39462 17.2275 3.86502C17.5 4.3998 17.5 5.09987 17.5 6.5V13.5C17.5 14.9001 17.5 15.6002 17.2275 16.135C16.9878 16.6054 16.6054 16.9878 16.135 17.2275C15.6002 17.5 14.9001 17.5 13.5 17.5H6.5C5.09987 17.5 4.3998 17.5 3.86502 17.2275C3.39462 16.9878 3.01217 16.6054 2.77248 16.135C2.5 15.6002 2.5 14.9001 2.5 13.5V6.5C2.5 5.09987 2.5 4.3998 2.77248 3.86502C3.01217 3.39462 3.39462 3.01217 3.86502 2.77248C4.3998 2.5 5.09987 2.5 6.5 2.5Z" />
    ),
  },
}

export type NavIconName = keyof typeof NAV_PATHS

/** A rail glyph, drawn the way the reference's sprite <use> draws it. */
export function NavIcon({ name, className = 'ico' }: { name: NavIconName; className?: string }) {
  const p = NAV_PATHS[name]
  return (
    <svg
      className={className}
      viewBox={p.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {p.body}
    </svg>
  )
}

/** The status marks: an empty ring, a half-filled ring, a paused ring, a filled tick. */
export type StatusMark = 'ring' | 'half' | 'paused' | 'done' | 'dash'

export function StatusGlyph({ mark }: { mark: StatusMark }) {
  if (mark === 'done') {
    return (
      <svg viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        <path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (mark === 'dash') {
    return (
      <svg viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        <path d="M5.3 8h5.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {mark === 'half' && <path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor" />}
      {mark === 'paused' && <path d="M6.6 5.9v4.2M9.4 5.9v4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  )
}

export const SortArrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export const MoreDots = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <circle cx="3.5" cy="8" r="1.2" />
    <circle cx="8" cy="8" r="1.2" />
    <circle cx="12.5" cy="8" r="1.2" />
  </svg>
)

export const SearchGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-5.2-5.2" />
  </svg>
)

export const ClipGlyph = () => (
  <svg className="ic ic-clip" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.5 11.2l-8.3 8.3a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9" />
  </svg>
)

export const SendArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
)
