// @vitest-environment happy-dom
// The row of chips above the text (ContextChips.tsx), as the chat input prototype draws it: a chip
// per file, folder, tool or skill, its own Remove named for it, and the states an upload adds.
import { TooltipProvider } from '@/components/ui/tooltip'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ContextChips, { FAILED_TITLE } from './ContextChips'
import type { ContextChip } from './types'

// React only checks act() where this flag is on
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const draw = (chips: ContextChip[], onRemove: (key: string) => void = () => undefined) =>
  act(() => root.render(createElement(TooltipProvider, null, createElement(ContextChips, { chips, onRemove }))))

const chipsShown = () => [...host.querySelectorAll<HTMLElement>('.ctx-chip')]
const removeOf = (name: string) => host.querySelector<HTMLButtonElement>(`button[aria-label="Remove ${name}"]`)

describe('ContextChips', () => {
  it('draws nothing with no chips', () => {
    draw([])
    expect(host.innerHTML).toBe('')
  })

  it('draws one chip per item, in order, each with its mark, its name and a Remove named for it', () => {
    draw([
      { key: 'tool:deep', kind: 'tool', label: 'Deep research' },
      { key: 'skill:s1', kind: 'skill', label: 'Contract review', title: 'Reviews a contract' },
      { key: 'u1', kind: 'file', label: 'NDA.docx' },
      { key: 'z', kind: 'folder', label: 'Supplier renewals' },
    ])
    const chips = chipsShown()
    expect(chips.map((c) => c.querySelector('.cn')?.textContent)).toEqual(['Deep research', 'Contract review', 'NDA.docx', 'Supplier renewals'])
    expect(chips.map((c) => c.dataset.kind)).toEqual(['tool', 'skill', 'file', 'folder'])
    // a file carries its file-type mark, the rest a line mark
    expect(chips[2].querySelector('.fti svg[viewBox="0 0 52 52"]')).not.toBeNull()
    expect(chips[0].querySelector('.ctx-lic svg')).not.toBeNull()
    expect(chips[3].querySelector('.ctx-lic svg')).not.toBeNull()
    expect(chips[1].title).toBe('Reviews a contract')
    // the full name shows in TruncatedText's tooltip when cut, not as a native title
    expect(chips[2].title).toBe('')
    for (const n of ['Deep research', 'Contract review', 'NDA.docx', 'Supplier renewals']) expect(removeOf(n)).not.toBeNull()
    expect(host.querySelector('.ctx-chips')?.getAttribute('aria-label')).toBe('Attachments')
  })

  it("two file chips never share a gradient id", () => {
    draw([
      { key: 'a', kind: 'file', label: 'a.pdf' },
      { key: 'b', kind: 'file', label: 'b.pdf' },
    ])
    const ids = [...host.querySelectorAll('[id]')].map((e) => e.id)
    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('Remove calls onRemove with the chip key', () => {
    const onRemove = vi.fn()
    draw(
      [
        { key: 'u1', kind: 'file', label: 'NDA.docx' },
        { key: 'u2', kind: 'file', label: 'Brief.pdf' },
      ],
      onRemove,
    )
    act(() => removeOf('Brief.pdf')!.click())
    expect(onRemove).toHaveBeenCalledWith('u2')
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('pressing Remove does not take the focus from the text box', () => {
    draw([{ key: 'u1', kind: 'file', label: 'NDA.docx' }])
    const box = document.createElement('textarea')
    document.body.appendChild(box)
    box.focus()
    const down = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    act(() => {
      removeOf('NDA.docx')!.dispatchEvent(down)
    })
    expect(down.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(box)
    box.remove()
  })

  it('a file going up shows the ring in place of its mark', () => {
    draw([{ key: 'u1', kind: 'file', label: 'NDA.docx', state: 'uploading' }])
    const chip = chipsShown()[0]
    expect(chip.classList.contains('is-uploading')).toBe(true)
    const ring = chip.querySelector('svg.cv-ring.ctx-ring')
    expect(ring?.getAttribute('aria-label')).toBe('Uploading NDA.docx')
    expect(chip.querySelector('.fti')).toBeNull()
    expect(removeOf('NDA.docx')).not.toBeNull()
  })

  it('a failed file shows the red "!" and says the upload failed', () => {
    draw([{ key: 'u1', kind: 'file', label: 'NDA.docx', state: 'failed' }])
    const chip = chipsShown()[0]
    expect(chip.classList.contains('is-failed')).toBe(true)
    expect(chip.title).toBe(FAILED_TITLE)
    expect(FAILED_TITLE).toBe('File upload failed')
    const bang = chip.querySelector('.ctx-bang')
    expect(bang?.textContent).toBe('!')
    expect(bang?.getAttribute('aria-label')).toBe('File upload failed')
    expect(chip.querySelector('.fti')).toBeNull()
    expect(removeOf('NDA.docx')).not.toBeNull()
  })

  it('an image shows its preview as the mark, and the picture mark until it has one', () => {
    draw([
      { key: 'i1', kind: 'image', label: 'scan.png', thumbUrl: 'blob:thumb' },
      { key: 'i2', kind: 'image', label: 'photo' },
    ])
    const [withThumb, without] = chipsShown()
    expect(withThumb.querySelector<HTMLImageElement>('img.ctx-thumb')?.getAttribute('src')).toBe('blob:thumb')
    expect(without.querySelector('img')).toBeNull()
    expect(without.querySelector('.fti svg')).not.toBeNull()
  })

  it('takes a class for its place', () => {
    act(() => root.render(createElement(TooltipProvider, null, createElement(ContextChips, { chips: [{ key: 'a', kind: 'file', label: 'a.pdf' }], onRemove: () => undefined, className: 'in-box' }))))
    expect(host.querySelector('.ctx-chips.in-box')).not.toBeNull()
  })
})
