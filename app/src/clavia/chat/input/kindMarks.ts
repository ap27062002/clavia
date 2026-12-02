// The coloured marks a tagged source wears, as the chat input prototype draws them
// (prototype/chat-input-v1/chat-input.html, LB-1562): in the Add context window's rows (PickIcon)
// and inside the box's mention pills (kindMarkHtml / mentionIconHtml, plain markup, since a pill
// lives in a contenteditable that React does not draw). A person wears their initials, as the
// prototype's `__mentIc` gives them; a kind with no drawing of its own keeps its line mark.
import { createElement, useId } from 'react'

import type { Mention, MentionKind } from './types'

const ICON: Record<MentionKind, string> = {
  person: '<circle cx="12" cy="8.4" r="3.6"/><path d="M4.8 19.6c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
  web: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.4 2.7 2.4 14.1 0 16.8M12 3.6c-2.4 2.7-2.4 14.1 0 16.8"/>',
  playbook: '<path d="M12 6.6C10.4 5.3 8.2 4.7 5 4.8v12.6c3.2-.1 5.4.5 7 1.8 1.6-1.3 3.8-1.9 7-1.8V4.8c-3.2-.1-5.4.5-7 1.8z"/><path d="M12 6.6v12.6"/>',
  template: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/><path d="M9 12.6h6M9 16h4"/>',
  'review-table': '<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2"/><path d="M3.8 9.4h16.4M9.6 9.4v10M3.8 14.4h16.4"/>',
  artifact: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/>',
}

/** The mark a kind wears on its rows, in the @ menu and the Source picker. */
export function TagKindIcon({ kind, className }: { kind: MentionKind; className?: string }) {
  return createElement('svg', {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    dangerouslySetInnerHTML: { __html: ICON[kind] },
  })
}

/** The Add context window's own marks, as the chat input prototype draws them
 * (prototype/chat-input-v1, LB-1562): a playbook is a bound book, a template a page with blanks,
 * a review table a page with a grid, an artifact the document tile. People and the web keep the
 * line marks they wear in the @ menu. */
const PICK_ICON: Partial<Record<MentionKind, { box: string; svg: string }>> = {
  playbook: {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-skB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8a9e"/><stop offset="1" stop-color="#5d6b80"/></linearGradient></defs><path d="M6.6 4.2h12.6a1 1 0 0 1 1 1v15.3a1 1 0 0 1-1 1H6.6Z" fill="#f6f5f1" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M19 6v13.8M17.9 6v13.8" stroke="#dcdad4" stroke-width=".6"/><rect x="3.8" y="2.6" width="14.4" height="17.6" rx="1.4" fill="url(#srcp-skB)" stroke="rgba(24,24,24,.38)" stroke-width=".8"/><path d="M6.4 2.9v17" stroke="rgba(0,0,0,.18)" stroke-width="1"/><path d="M7 2.9v17" stroke="rgba(255,255,255,.18)" stroke-width=".6"/><rect x="9" y="6.6" width="6.6" height="3" rx=".6" fill="#fff" opacity=".93"/><path d="M14 20v2.6l1-.8 1 .8V20" fill="#c9a463" stroke="rgba(24,24,24,.25)" stroke-width=".4"/>',
  },
  template: {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1ef"/></linearGradient><linearGradient id="srcp-skF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset="1" stop-color="#dcdcd8"/></linearGradient></defs><path d="M6 2.5h8.2l4.3 4.3v13.7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" fill="url(#srcp-skP)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M14.2 2.6v3.4c0 .5.4.8.8.8h3.4" fill="url(#srcp-skF)" stroke="rgba(24,24,24,.24)" stroke-width=".8" stroke-linejoin="round"/><path d="M7.8 8.2h4.6" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/><rect x="7.6" y="10.9" width="8.8" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/><rect x="7.6" y="15.6" width="5.6" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/>',
  },
  'review-table': {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-rtP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1ef"/></linearGradient><linearGradient id="srcp-rtF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset="1" stop-color="#dcdcd8"/></linearGradient></defs><path d="M6 2.5h8.2l4.3 4.3v13.7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" fill="url(#srcp-rtP)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M14.2 2.6v3.4c0 .5.4.8.8.8h3.4" fill="url(#srcp-rtF)" stroke="rgba(24,24,24,.24)" stroke-width=".8" stroke-linejoin="round"/><rect x="7.4" y="10" width="9.2" height="8.6" rx=".8" fill="#fff" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.4 12.9h9.2M7.4 15.8h9.2M10.6 10v8.6" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.8 7.8h4" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/>',
  },
  artifact: {
    box: '0 0 52 52',
    svg: '<defs><radialGradient id="srcp-arA" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4 -7) scale(62)"><stop stop-color="#5E58F2"/><stop offset="1" stop-color="#2A2390"/></radialGradient><linearGradient id="srcp-arB" x1="50" y1="1" x2="33" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#F1F0FF"/><stop offset="1" stop-color="#C9C5FA"/></linearGradient></defs><path d="M0 5.909C0 2.646 2.918 0 6.518 0H31.496L51.236 17.035C51.725 17.478 52 18.079 52 18.706V46.091C52 49.354 49.082 52 45.482 52H6.518C2.918 52 0 49.354 0 46.091V5.909Z" fill="url(#srcp-arA)"/><path d="M31.49 12.64V.01L50.77 16.68H35.94C33.48 16.68 31.49 14.87 31.49 12.64Z" fill="url(#srcp-arB)"/><path d="M17 13a.75.75 0 0 1 .75.75v.57a.75.75 0 0 1-1.48.18h-1.52V27h1.5a.75.75 0 0 1 1.5.05v.7a.75.75 0 0 1-.75.75h-6a.75.75 0 0 1-.75-.75v-.7a.75.75 0 0 1 1.5-.05h1.5V14.5h-1.52a.75.75 0 0 1-1.48-.18v-.57A.75.75 0 0 1 11 13h6Z" fill="#E6E4FF"/><path d="M40 29.82H11c-1.1 0-2 1.19-2 2.67V38h33v-5.51c0-1.48-.9-2.67-2-2.67Z" fill="#5B51F5"/><path d="M40 46.18H11c-1.1 0-2-1.2-2-2.67V38h33v5.51c0 1.47-.9 2.67-2 2.67Z" fill="#9D97F7"/>',
  },
}

// each mark gets its own gradient ids, so a list of twenty playbooks (or a box of pills) holds no id twice
const ownIds = (svg: string, uid: string) => svg.replace(/srcp-/g, `srcp-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}-`)

/** A row's mark in the Add context window. */
export function PickIcon({ kind }: { kind: MentionKind }) {
  const uid = useId()
  const own = PICK_ICON[kind]
  if (!own) return createElement(TagKindIcon, { kind, className: 'srcp-ic' })
  return createElement('svg', {
    className: 'srcp-ic is-own',
    viewBox: own.box,
    fill: 'none',
    'aria-hidden': 'true',
    dangerouslySetInnerHTML: { __html: ownIds(own.svg, uid) },
  })
}

/** A kind's mark as an `<svg>` string, its gradient ids made unique by `uid`; the line mark when it has no drawing. */
export function kindMarkHtml(kind: MentionKind, uid: string): string {
  const own = PICK_ICON[kind]
  if (own) return `<svg viewBox="${own.box}" fill="none" aria-hidden="true">${ownIds(own.svg, uid)}</svg>`
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[kind]}</svg>`
}

/** A name's initials, at most two, as the app's faces draw them. */
export const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

const escHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** What a pill shows before its label: a person's initials avatar, else the kind's mark. */
export function mentionIconHtml(m: Mention, uid: string): string {
  if (m.kind === 'person') return `<span class="ri-pill-av" aria-hidden="true">${escHtml(initialsOf(m.label))}</span>`
  return kindMarkHtml(m.kind, uid)
}
