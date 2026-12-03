// Area F — the small marks the Templates chat screens share, drawn as the prototype draws them
// (template-new.js, playbooks.js PB_UPLOAD, the composer's + and send): the paper clip, the Repository's mark,
// the + and send glyphs, a file as a chip in an ask box, a file's paper tile, and the source menus.
import type { ReactNode } from 'react'
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import sharepointLogo from '@/clavia/icons/brand/sharepoint.svg'

/** The composer's +: 19px on a 24 grid. */
export const PLUS_19 = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
/** The composer's send arrow: 16px on a 24 grid. */
export const SEND_16 = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
)
/** Upload files: the prototype's paper clip (PB_UPLOAD). */
export const CLIP = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.2l-8.3 8.3a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9" />
  </svg>
)
/** From Computer, in the dialog's Add menu. */
const FROM_COMPUTER = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    <path d="M4.5 14.5v4A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-4" />
  </svg>
)
/** The Repository: the rail's own mark (icons/icon-vault.svg), in ink, as the prototype's Vault row has it. */
export const REPOSITORY_MARK = (
  <svg className="ic" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="1.625" y="1.625" width="12.75" height="11.5" rx="2.25" />
    <circle cx="8" cy="7.375" r="2.5" />
    <path d="M8 4.875V5.9M8 8.85V9.875M4.25 13.125V14.375M11.75 13.125V14.375" />
  </svg>
)
/** A dialog's close: 15px on a 24 grid (the prototype's pbv-icon). */
export const CLOSE_15 = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const CHIP_X = (
  <svg className="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </svg>
)
const CHIP_CLIP = (
  <svg className="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.2l-8.3 8.3a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9" />
  </svg>
)

/** A file in an ask box, as the composer's pill: the clip turns to × on hover, and × takes it out. */
export function FileChip({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <span className="modechip tc-chip" title={name}>
      <button className="sw" type="button" aria-label={`Remove ${name}`} onClick={onRemove}>
        {CHIP_CLIP}
        {CHIP_X}
      </button>
      <span className="tc-chip-n">{name}</span>
    </span>
  )
}

/** A file's paper tile: the page with its type in Word blue or PDF red (the prototype's mxTile + tpn-tile). */
export function FileTile({ name, children }: { name: string; children?: ReactNode }) {
  const pdf = /\.pdf$/i.test(name)
  return (
    <span className={`tc-tile is-${pdf ? 'pdf' : 'doc'}`} aria-hidden="true">
      <span className="mx-tile mx-tile--file">
        <span className="mx-tile-ext">{pdf ? 'pdf' : 'doc'}</span>
      </span>
      {children}
    </span>
  )
}

/** One app's row in a source menu: its words, and `disabled` (with `why` as the tooltip) while the company's connection cannot be used (LB-1776). */
export type SourceRow = { label: string; run: () => void; disabled?: boolean; why?: string }

/**
 * The sources a file comes from, in the prototype's order: an upload row first when there is one, the
 * Repository, then each connected app with its logo. `rule` puts the prototype's line after the upload
 * row (the dialog's Add menu) or after the Repository (Add From); the ask box's + menu has none.
 */
export function sourceMenu({
  upload,
  repository,
  sharePoint,
  rule,
}: {
  upload?: { label: string; run: () => void }
  repository: () => void
  sharePoint?: SourceRow
  rule: 'after-upload' | 'after-repository' | false
}): MenuEntry[] {
  const apps: MenuEntry[] = sharePoint
    ? [{ label: sharePoint.label, img: sharepointLogo, disabled: sharePoint.disabled, why: sharePoint.why, run: sharePoint.run }]
    : []
  const repo: MenuEntry = { label: 'Repository', mark: REPOSITORY_MARK, run: repository }
  const up: MenuEntry[] = upload ? [{ label: upload.label, mark: upload.label === 'From Computer' ? FROM_COMPUTER : CLIP, run: upload.run }] : []
  if (rule === 'after-upload') return [...up, { rule: true }, repo, ...apps]
  if (rule === 'after-repository') return [...up, repo, ...(apps.length ? [{ rule: true } as MenuEntry, ...apps] : [])]
  return [...up, repo, ...apps]
}

/** A template's own mark (the prototype's KIND_ICON.template): a sheet, two lines of text, two fields. */
export const TEMPLATE_MARK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.6" y="1.9" width="14.8" height="20.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
    <path d="M7.8 6.9h8.4M7.8 9.9h8.4M7.8 13.6h1.8M7.8 16.6h1.8" stroke="#DDD8D1" strokeWidth="1" strokeLinecap="round" />
    <path d="M12 13.6h4.2M12 16.6h4.2" stroke="#C2BBB1" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

/** Edit with Chat: the prototype's bubble with a tail (artifacts.js xp-edit). */
export const CHAT_BUBBLE = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.8 4.8h10.4a3 3 0 0 1 3 3v5.9a3 3 0 0 1-3 3h-5.1L8 20.2v-3.5H6.8a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3z" />
  </svg>
)
