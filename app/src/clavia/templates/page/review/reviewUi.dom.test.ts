// @vitest-environment happy-dom
// rangeIn: a thread's quote and a suggestion's words are saved in the stored words (a placeholder as {{key}},
// struck words left out, spaces squashed); the page shows a placeholder as its chip's name. The range is found in
// the stored words and lit on the page, chip and all.
import { afterEach, describe, expect, it } from 'vitest'
import { makeChip, paint, read } from '@/clavia/templates/page/placeholders/chips'
import { rangeIn } from '@/clavia/templates/page/review/reviewUi'

const LABELS: Record<string, string> = { party_a_name: '[Party A name]', governing_law: '[Governing law]', counterparty_registered_office_address: '[Address]' }

/** A paragraph as the wording draws it: words, and each placeholder a chip showing its name. */
function para(stored: string) {
  const p = document.createElement('p')
  paint(p, stored)
  for (const c of p.querySelectorAll<HTMLElement>('.mx-chip')) c.textContent = LABELS[c.dataset.key!] ?? c.dataset.key!
  document.body.append(p)
  return p
}
/** What a range covers, read back the way the editor saves a quote. */
const quoted = (r: Range | null) => {
  expect(r).toBeTruthy()
  const box = document.createElement('div')
  box.append(r!.cloneContents())
  return read(box)
}
/** The stored offset of the range's start: the words before it, read as stored. */
const startOf = (p: HTMLElement, r: Range) => {
  const head = document.createRange()
  head.setStart(p, 0)
  head.setEnd(r.startContainer, r.startOffset)
  const box = document.createElement('div')
  box.append(head.cloneContents())
  return read(box).length
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('rangeIn: a quote next to a placeholder', () => {
  it('a quote with no placeholder is found as before', () => {
    const p = para('The Receiving Party shall keep it secret.')
    expect(rangeIn(p, 'keep it secret')?.toString()).toBe('keep it secret')
    expect(rangeIn(p, 'not here')).toBeNull()
  })

  it('a quote that takes in a placeholder lights the chip with the words around it', () => {
    const p = para('This NDA is made by {{party_a_name}} and the other party.')
    const r = rangeIn(p, 'made by {{party_a_name}} and the', 11)
    expect(quoted(r)).toBe('made by {{party_a_name}} and the')
    expect(r!.toString()).toBe('made by [Party A name] and the')
  })

  it('a quote that is only the placeholder lights the chip', () => {
    const p = para('Signed by {{party_a_name}}.')
    expect(rangeIn(p, '{{party_a_name}}', 10)?.toString()).toBe('[Party A name]')
  })

  it('a quote that ends right before a chip, and one that starts right after it', () => {
    const p = para('The laws of {{governing_law}}, and the courts there.')
    expect(rangeIn(p, 'The laws of', 0)?.toString()).toBe('The laws of')
    expect(rangeIn(p, 'The laws of {{governing_law}}', 0)?.toString()).toBe('The laws of [Governing law]')
    expect(rangeIn(p, ', and the courts', 29)?.toString()).toBe(', and the courts')
    expect(rangeIn(p, '{{governing_law}}, and the', 12)?.toString()).toBe('[Governing law], and the')
  })

  it('words that come twice after a chip: the stored start picks the right copy', () => {
    // the key is far longer than the name its chip shows, so a start read in stored words, measured on screen,
    // lands nearer the second copy
    const p = para('{{counterparty_registered_office_address}} pays the fee and the fee.')
    const stored = read(p)
    const first = stored.indexOf('the fee')
    const second = stored.lastIndexOf('the fee')
    const r1 = rangeIn(p, 'the fee', first)
    expect(r1?.toString()).toBe('the fee')
    expect(startOf(p, r1!)).toBe(first)
    expect(startOf(p, rangeIn(p, 'the fee', second)!)).toBe(second)
  })

  it('struck words of a tracked change are not in the quote, and the range still lights the words around them', () => {
    const p = para('The term is ')
    const del = document.createElement('span')
    del.className = 'mx-tc-del'
    del.textContent = 'three'
    const ins = document.createElement('span')
    ins.className = 'mx-tc-ins'
    ins.textContent = 'five'
    p.append(del, ins, ' years from ', makeChip('party_a_name'), '.')
    p.querySelector<HTMLElement>('.mx-chip')!.textContent = '[Party A name]'
    // the quote as the editor saves it: the struck "three" left out
    expect(read(p)).toBe('The term is five years from {{party_a_name}}.')
    const r = rangeIn(p, 'is five years from {{party_a_name}}', 9)
    expect(r?.toString()).toBe('is threefive years from [Party A name]')
    expect(quoted(r)).toBe('is five years from {{party_a_name}}')
  })

  it('spaces are squashed the way a saved quote squashes them', () => {
    const p = para('Paid by  {{party_a_name}}\n within thirty days.')
    expect(rangeIn(p, 'by {{party_a_name}} within', 5)?.toString()).toBe('by  [Party A name]\n within')
  })
})
