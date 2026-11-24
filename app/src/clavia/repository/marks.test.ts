// The Repository's status marks follow the design (LB-854, pm:answers.md "Yes, recommended
// option"): three filled discs, each with a white sign. Intake keeps its own marks.
import { describe, expect, it } from 'vitest'
import { STATUS_MARK } from './marks'

const filledDisc = (svg: string) => /<circle[^>]*r="6.5"[^>]*fill="currentColor"/.test(svg)

describe('the Repository status marks (legal-repository-document.r.status-and-source-show-their-icon)', () => {
  it('draws Active as a filled green disc with a white tick', () => {
    expect(STATUS_MARK.active.color).toBe('#3A8457')
    expect(filledDisc(STATUS_MARK.active.svg)).toBe(true)
    expect(STATUS_MARK.active.svg).toContain('d="M5.4 8.2l1.8 1.8 3.5-3.7"')
    expect(STATUS_MARK.active.svg).toContain('stroke="#fff"')
  })
  it('draws Expired as a filled grey disc with a white dash', () => {
    expect(STATUS_MARK.expired.color).toBe('#9A968E')
    expect(filledDisc(STATUS_MARK.expired.svg)).toBe(true)
    expect(STATUS_MARK.expired.svg).toContain('d="M5.3 8h5.4"')
    expect(STATUS_MARK.expired.svg).toContain('stroke="#fff"')
  })
  it('draws Terminated as a filled red disc with a white cross', () => {
    expect(STATUS_MARK.terminated.color).toBe('#B4472F')
    expect(filledDisc(STATUS_MARK.terminated.svg)).toBe(true)
    expect(STATUS_MARK.terminated.svg).toContain('M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2')
    expect(STATUS_MARK.terminated.svg).toContain('stroke="#fff"')
  })
  it('no longer draws the half-full circle the Intake list uses', () => {
    for (const m of Object.values(STATUS_MARK)) expect(m.svg).not.toContain('a3.4 3.4 0 0 1 0 6.8z')
  })
})

// LB-851 / LB-852 again (QA): the Group button draws the design's two stacked boxes, and
// Collapse all / Expand all names itself in the app's own tooltip, not the browser's title.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TooltipProvider } from '@/components/ui/tooltip'
import { FoldButton, GROUP_BUTTON_BOXES, GroupButtonIcon } from './marks'

describe('the Group toolbar (legal-repository-document.r.the-group-button-shows-it-is-on)', () => {
  it('draws the Group picture as two boxes of one size, one over the other, apart', () => {
    expect(GROUP_BUTTON_BOXES).toHaveLength(2)
    const [top, bottom] = GROUP_BUTTON_BOXES
    expect(bottom.x).toBe(top.x)
    expect(bottom.width).toBe(top.width)
    expect(bottom.height).toBe(top.height)
    expect(bottom.y).toBeGreaterThan(top.y + top.height)
    const svg = renderToStaticMarkup(createElement(GroupButtonIcon))
    expect(svg.match(/<rect /g)).toHaveLength(2)
    expect(svg).not.toContain('<path')
  })
  // LB-851 again (Hitansh, 16 Nov: "Not resolved, check the icons"; earlier: "there should be a
  // bit more space between the rectangles"): the design the ticket links draws the Group picture as
  // two 17x6 boxes 4 apart (rect x 3.5, y 4 and 14, rx 1.5, stroke 1.7 on a 24 grid). The repo's
  // prototype drew them 16.5x6.75 and only 2.25 apart, which is what QA kept rejecting.
  it('draws the boxes exactly as the linked design does, 4 apart on a 24-grid', () => {
    const svg = renderToStaticMarkup(createElement(GroupButtonIcon))
    expect(svg).toContain('viewBox="0 0 24 24"')
    expect(svg).toContain('stroke-width="1.7"')
    expect(svg.match(/rx="1.5"/g)).toHaveLength(2)
    const [top, bottom] = GROUP_BUTTON_BOXES
    expect(top).toEqual({ x: 3.5, y: 4, width: 17, height: 6 })
    expect(bottom).toEqual({ x: 3.5, y: 14, width: 17, height: 6 })
    expect(bottom.y - (top.y + top.height)).toBe(4)
  })
  it('names Collapse all and Expand all in the app tooltip, with no slow title', () => {
    const html = (anyShut: boolean) =>
      renderToStaticMarkup(createElement(TooltipProvider, null, createElement(FoldButton, { anyShut, onClick: () => {} })))
    expect(html(false)).toContain('aria-label="Collapse all"')
    expect(html(true)).toContain('aria-label="Expand all"')
    expect(html(false)).not.toContain('title=')
    expect(html(false)).toContain('data-state="closed"') // the Radix tooltip trigger
  })
})

// LB-853 again (QA: "the indentation, the group header icons, the bolding, the dividers"): the
// group header and the rows under it are drawn as the design draws them.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { GROUP_PICTURE_PATHS } from './marks'

/** every x,y a path names, made absolute (M, h, v, l, a and z only, as these paths use) */
function pathBox(d: string) {
  const xs: number[] = []
  const ys: number[] = []
  let x = 0
  let y = 0
  for (const [, cmd, args] of d.matchAll(/([MmHhVvLlAaZz])([^MmHhVvLlAaZz]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) ?? []).map(Number)
    const at = (nx: number, ny: number) => {
      ;[x, y] = [nx, ny]
      xs.push(x)
      ys.push(y)
    }
    if (cmd === 'M' || cmd === 'L') for (let i = 0; i < n.length; i += 2) at(n[i], n[i + 1])
    else if (cmd === 'l') for (let i = 0; i < n.length; i += 2) at(x + n[i], y + n[i + 1])
    else if (cmd === 'h') for (const v of n) at(x + v, y)
    else if (cmd === 'v') for (const v of n) at(x, y + v)
    else if (cmd === 'a') for (let i = 0; i < n.length; i += 7) at(x + n[i + 5], y + n[i + 6])
  }
  return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), minX: Math.min(...xs), maxX: Math.max(...xs) }
}

describe('a group header and its rows (legal-repository-document.r.a-group-header-says-its-name-and-count)', () => {
  const css = readFileSync(resolve(__dirname, 'repository.css'), 'utf8')
  const rule = (sel: string) => css.split('\n').find((l) => l.startsWith(sel + ' {')) ?? ''

  // LB-927 (after LB-853): the header pictures and the rows' file tiles are matched in size —
  // both pictures 25px (still on a 24 grid), stroke 1.5, in #BDB7AD.
  it('draws the building and the layers 25px, stroke 1.5, #BDB7AD', () => {
    expect(GROUP_PICTURE_PATHS.building).toBe('M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3')
    expect(GROUP_PICTURE_PATHS.layers).toBe('M12 4 4 8l8 4 8-4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4')
    const b = pathBox(GROUP_PICTURE_PATHS.building)
    expect([b.minX, b.maxX]).toEqual([3, 21])
    const l = pathBox(GROUP_PICTURE_PATHS.layers)
    expect([l.minX, l.maxX, l.w]).toEqual([4, 20, 16])
    expect(rule('.rp-grp-ic')).toContain('width: 25px; height: 25px; color: #BDB7AD')
    expect(rule('.rp-grp-ic svg')).toContain('width: 25px; height: 25px')
    const screen = readFileSync(resolve(__dirname, 'RepositoryListScreen.tsx'), 'utf8')
    const kindIc = screen.slice(screen.indexOf('const GroupKindIc'), screen.indexOf('/** One batch'))
    expect(kindIc.match(/strokeWidth="1\.5"/g)).toHaveLength(2)
    expect(kindIc).not.toContain('strokeWidth="1.25"')
  })
  // LB-927: a row's DOC or PDF tile is 19 × 23, centred in a 25 × 25 slot (so it lines up with the
  // header's 25px picture), radius 3.5, a #CAC3B7 border on white, #D4CEC4 lines, its label 5.5px #8D877D.
  it("draws a row's file tile 19 × 23 in a 25 × 25 slot, as the design does", () => {
    expect(rule('.rp-card .mx-tile--file')).toContain('width: 19px; height: 23px; margin: 1px 3px; border-radius: 3.5px; border-color: #CAC3B7; background: var(--cv-surface)')
    expect(rule('.rp-card .mx-tile--file::after')).toContain('#D4CEC4')
    // hovering a row must not lighten the border to the shared --line-strong
    expect(rule('.rp-card .pb-row:hover .mx-tile--file')).toContain('border-color: #CAC3B7')
    expect(rule('.rp-card .mx-tile--file .mx-tile-ext')).toContain('font-size: 5.5px; color: #8D877D')
  })
  it('makes the header as tall as a document row, the chevron at the edge, the name semibold at 14px', () => {
    expect(rule('.rp-grp-in')).toContain('height: 60px; padding: 0;')
    expect(rule('.rp-grp-in')).toContain('gap: 8px')
    expect(rule('.rp-grp-chev')).toContain('color: var(--text-soft)')
    expect(rule('.rp-grp-t')).toContain('font-size: 14px; font-weight: 600')
    expect(rule('.rp-grp-n')).toContain('font-size: 12px; line-height: 18px; font-weight: 400; color: var(--text-faint)')
    expect(rule('.rp-grp-n')).not.toContain('margin-left')
  })
  it('indents a document under its header 46px and draws the design\'s dividers', () => {
    expect(rule('.pb-row.is-in-grp .pb-td-name')).toContain('padding-left: 46px')
    // a full-width line above every header but the first, and under each header
    expect(rule('.rp-grp::before, .rp-grp + .pb-row::before')).toContain('left: 12px; right: 12px; height: 1px; background: var(--line-soft)')
    expect(rule('.pb-tbody > .rp-grp:first-child::before')).toContain('display: none')
    // between two documents of one group, the line starts where they do (12px row inset + 46px)
    expect(rule('.pb-row.is-in-grp + .pb-row.is-in-grp::before')).toContain('left: 58px')
  })
})

// LB-851 again (Hitansh, 16 Nov: "after selecting group by option the Group Feature remains
// highlighted, it should not be. It should behave like the filter options."): a filter chip with
// a value keeps bold text once its menu closes, never a filled background (.mx-dd.is-on in
// clavia.css carries no `background`) — the Group button's own `.is-on` must match, not keep the
// sunk fill it used to add on top.
describe('the Group button once a grouping is chosen (legal-repository-document.r.the-group-button-shows-it-is-on)', () => {
  const css = readFileSync(resolve(__dirname, 'repository.css'), 'utf8')
  const rule = (sel: string) => css.split('\n').find((l) => l.startsWith(sel + ' {')) ?? ''

  it('stays bold text with no background, the same "is-on" a filter chip keeps', () => {
    const onRule = rule('.rp-group.is-on')
    expect(onRule).toContain('color: var(--text)')
    expect(onRule).toContain('font-weight: 500')
    expect(onRule).not.toContain('background')
    expect(onRule).not.toContain('box-shadow')
  })
})

// LB-853 again (Hitansh, 16 Nov: "the Name column is taking a lot of space in the list view, and
// there is lot of column gap between Name and Type"): useFitColumns measures every row's intrinsic
// width and sizes the column to the widest one it finds (fitColumns.ts) — so a single document
// with an unusually long name otherwise sets the Name column's width for the whole table, pushing
// the other columns into a cramped, uneven gap. A cap on the cell itself (not a descendant: a
// max-width on the row-name span inside it is not read back during `max-content` track sizing)
// bounds what one outlier row can ask for.
describe('the Name column does not balloon from one long document name (LB-853)', () => {
  const css = readFileSync(resolve(__dirname, 'repository.css'), 'utf8')
  const rule = (sel: string) => css.split('\n').find((l) => l.startsWith(sel + ' {')) ?? ''

  it('caps the Name cell itself, the grid item useFitColumns measures', () => {
    expect(rule('.rp-card .rp-c-name.pb-td-name')).toContain('max-width: 340px')
  })
})

// LB-909 (QA: "Group headers scroll away and turn grey on hover"): in the design a group header
// stays pinned just under the column titles while its documents scroll, until the next header
// slides over it, and only document rows fill on hover — never a group header.
describe('a group header while scrolling and under the pointer (LB-909)', () => {
  const css = readFileSync(resolve(__dirname, 'repository.css'), 'utf8')
  const rule = (sel: string) => css.split('\n').find((l) => l.startsWith(sel + ' {')) ?? ''

  it('is pinned under the column titles, on an opaque surface, beneath them', () => {
    const pin = rule('.view > .pb.is-list .rp-card .pb-tbody > .rp-grp')
    expect(pin).toContain('position: sticky; top: var(--stk3, 0px); z-index: 2')
    expect(pin).toContain('background: var(--surface, var(--cv-surface))')
  })
  it('is not pinned while the table scrolls sideways in its own box, as the column titles are not', () => {
    expect(rule('.view > .pb.is-list .rp-card .pb-table.is-wide .pb-tbody > .rp-grp')).toContain('position: relative; top: auto')
  })
  it('has no hover fill', () => {
    expect(css).not.toMatch(/\.rp-grp:hover[^{]*\{[^}]*background/)
  })
})

// LB-924 (QA): "Device upload" shows the laptop the linked design draws, not an upload arrow,
// wherever the source is shown: the list's Source cell, the Source chip's menu and the details page.
import { SourceCell, SourceIcon } from './marks'

describe('the Device upload mark (legal-repository-document.r.status-and-source-show-their-icon)', () => {
  const laptop = (html: string) =>
    html.includes('<rect x="4" y="5" width="16" height="11" rx="1.8"') && html.includes('d="M2.5 19.5h19"')
  it('draws a laptop, a screen over a base line, on a 24 grid', () => {
    const html = renderToStaticMarkup(createElement(SourceIcon, { source: 'device-upload' }))
    expect(laptop(html)).toBe(true)
    expect(html).toContain('viewBox="0 0 24 24"')
    expect(html).toContain('stroke-width="1.7"')
  })
  it('no longer draws the upload arrow', () => {
    const html = renderToStaticMarkup(createElement(SourceIcon, { source: 'device-upload' }))
    expect(html).not.toContain('M12 15.5V3.5')
    expect(html).not.toContain('M8 7.5l4-4 4 4')
  })
  it('shows the laptop before the words in a Source cell', () => {
    const html = renderToStaticMarkup(createElement(SourceCell, { source: 'device-upload', label: 'Device upload' }))
    expect(laptop(html)).toBe(true)
    expect(html.indexOf('<rect')).toBeLessThan(html.indexOf('Device upload'))
  })
})
