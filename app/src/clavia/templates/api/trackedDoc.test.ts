// Track changes on a server template (LB-1491, LB-1492): the marks typing writes into a paragraph's markdown, read
// back as the page and Manage read them. Book: legal-template.update.r.tracked-changes-in-the-clavia-editor,
// legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, r.how-much-is-one-suggestion,
// legal-template-suggestion.r.the-author-takes-it-back, r.shown-as-word-shows-tracked-changes.
import { describe, expect, it } from 'vitest'
import { wordsOf } from '@/clavia/templates/api/docWords'
import { suggestionsInDoc } from '@/clavia/templates/api/reviewServer'
import { JOIN_HOLDS_A_SUGGESTION, OTHERS_WORDS, SPLIT_MOVES_A_SUGGESTION, tcSegments, tcSpans, trackedJoin, trackedMdForWords, trackedSplit } from '@/clavia/templates/api/trackedDoc'

const ME = { by: '518514', name: 'Matt Rivera' }
const T0 = '1796000000000'
const T1 = '1796000060000'
const INS = (at = T1) => `<ins data-by="518514" data-name="Matt Rivera" data-at="${at}" data-kind="person">`
const DEL = (at = T1) => `<del data-by="518514" data-name="Matt Rivera" data-at="${at}" data-kind="person">`
const ROGER_INS = '<ins data-by="777001" data-name="Roger Bennett" data-at="1795000000000" data-kind="person">'

const type = (md: string, text: string, at = T1, merge = true) => trackedMdForWords({ md }, text, ME, at, merge)
const shown = (md: string) => wordsOf(md).text

/** Manage, as a test stands it in: every mark of one person (at one time, when given) accepted or rejected. */
function settle(md: string, to: 'accept' | 'reject', at?: string, by = ME.by): string {
  for (;;) {
    const s = tcSpans(md)
      .filter((x) => x.author.by === by && (!at || x.author.at === at))
      .pop()
    if (!s) return md
    const keep = (s.tag === 'ins') === (to === 'accept')
    md = md.slice(0, s.os) + (keep ? md.slice(s.oe, s.cs) : '') + md.slice(s.ce)
  }
}

describe('typing with Track changes on writes the person’s own marks (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion)', () => {
  const P = 'The term is 60 days.'

  it('words typed at the end are inserted, named for the signed-in person, at the time given', () => {
    expect(type(P, 'The term is 60 days. Signed in London.')).toBe(`The term is 60 days.${INS()} Signed in London.</ins>`)
  })

  it('words typed in the middle and at the start are inserted where they were typed', () => {
    expect(type(P, 'The term is 60 calendar days.')).toBe(`The term is 60 ${INS()}calendar </ins>days.`)
    expect(type(P, 'Note: The term is 60 days.')).toBe(`${INS()}Note: </ins>The term is 60 days.`)
  })

  it('a word replaced is struck and the new one inserted, as one change: "60" struck and "30" marked, never "6" and "3"', () => {
    const md = type(P, 'The term is 30 days.')!
    expect(md).toBe(`The term is ${DEL()}60</del>${INS()}30</ins> days.`)
    const [s, ...more] = suggestionsInDoc([{ pageId: 'b1', docId: 'd1', md }])
    expect(more).toHaveLength(0)
    expect(s).toMatchObject({ by: ME.by, name: 'Matt Rivera', at: T1, delete: '60', insert: '30', viaClavia: false })
  })

  it('words taken out are struck, not removed: the draft keeps them until the change is accepted', () => {
    const md = type(P, 'The term is days.')!
    expect(md).toBe(`The term is ${DEL()}60 </del>days.`)
    expect(shown(md)).toBe('The term is days.')
    expect(settle(md, 'reject')).toBe(P)
  })

  it('typing on next to the person’s own insertion grows it: a run of typing is one suggestion (r.how-much-is-one-suggestion)', () => {
    const one = type(P, 'The term is 60 days. Sig', T0)!
    const two = type(one, 'The term is 60 days. Signed.', T1)!
    expect(two).toBe(`The term is 60 days.${INS(T0)} Signed.</ins>`)
    expect(suggestionsInDoc([{ pageId: 'b1', docId: 'd1', md: two }])).toHaveLength(1)
  })

  it('Backspace on and on joins the person’s own deletion', () => {
    const one = type('abc def', 'abc de', T0)!
    expect(one).toBe(`abc de${DEL(T0)}f</del>`)
    expect(type(one, 'abc d', T1)).toBe(`abc d${DEL(T0)}ef</del>`)
    // Delete forward, after one's own struck words, joins them too
    expect(type(`${DEL(T0)}ab</del>cd`, 'd', T1)).toBe(`${DEL(T0)}abc</del>d`)
  })

  it('legal-template-suggestion.r.the-author-takes-it-back: deleting words of one’s own insertion takes them back, and deleting all of it leaves the paragraph as it was', () => {
    const md = `The term is 60 days.${INS(T0)} Signed.</ins>`
    expect(type(md, 'The term is 60 days. Sign')).toBe(`The term is 60 days.${INS(T0)} Sign</ins>`)
    expect(type(md, 'The term is 60 days.')).toBe(P)
  })

  it('someone else’s suggestion is never changed: striking their words is refused with the reason', () => {
    const md = `The term is ${ROGER_INS}sixty</ins> days.`
    expect(() => type(md, 'The term is six days.')).toThrow(OTHERS_WORDS)
    expect(() => type(md, 'The term is days.')).toThrow(OTHERS_WORDS)
  })

  it('typing beside or inside someone else’s insertion puts the person’s words outside it, splitting it when in the middle', () => {
    const md = `The term is ${ROGER_INS}sixty</ins> days.`
    expect(type(md, 'The term is sixty calendar days.')).toBe(`The term is ${ROGER_INS}sixty</ins> ${INS()}calendar </ins>days.`)
    expect(type(md, 'The term is sixtyfold days.')).toBe(`The term is ${ROGER_INS}sixty</ins>${INS()}fold</ins> days.`)
    expect(type(md, 'The term is about sixty days.')).toBe(`The term is ${INS()}about </ins>${ROGER_INS}sixty</ins> days.`)
    const split = type(md, 'The term is sixXty days.')!
    expect(split).toBe(`The term is ${ROGER_INS}six</ins>${INS()}X</ins>${ROGER_INS}ty</ins> days.`)
    expect(shown(split)).toBe('The term is sixXty days.')
  })

  it('bold and the paragraph’s own look stay as the doc has them', () => {
    const md = '<p style="text-align:center">The **term** is 60 days.</p>'
    const out = type(md, 'The term is 30 days.')!
    expect(out).toBe(`<p style="text-align:center">The **term** is ${DEL()}60</del>${INS()}30</ins> days.</p>`)
    expect(settle(out, 'reject')).toBe(md)
    // letters only added to a word are an insertion, as Word tracks them
    expect(type('The **term** is 60 days.', 'The termination is 60 days.')).toBe(`The **term**${INS()}ination</ins> is 60 days.`)
    expect(type('The **term** is 60 days.', 'The team is 60 days.')).toBe(`The **${DEL()}term</del>${INS()}team</ins>** is 60 days.`)
  })

  it('a change the doc could not read back (inside a link’s words) is refused, never written wrong', () => {
    expect(() => type('See [60 days](https://x.test).', 'See [30 days](https://x.test).')).toThrow()
  })

  it('a placeholder typed inside an insertion is written inside it, its key read back the same', () => {
    const md = type(P, 'The term is 60 days. Notice to {{notice_address}}.')!
    expect(md).toBe(`The term is 60 days.${INS()} Notice to {{notice\\_address}}.</ins>`)
    expect(shown(md)).toBe('The term is 60 days. Notice to {{notice_address}}.')
  })

  it('typing into an empty paragraph inserts the words', () => {
    expect(type('&nbsp;', 'Hello')).toBe(`${INS()}Hello</ins>`)
    expect(trackedMdForWords({ md: '&nbsp;', heading: 2 }, 'Terms', ME, T1)).toBe(`## ${INS()}Terms</ins>`)
  })

  it('the same words again write nothing', () => {
    expect(type(P, P)).toBeNull()
  })
})

describe('Enter with Track changes on (the contract on LB-1491)', () => {
  const P = 'The term is 60 days. Either party may end it.'

  it('at the end of a paragraph: the paragraph as it is, and a new one wholly inserted; typing into it fills that insertion', () => {
    const { first, second } = trackedSplit({ md: P }, P.length, ME, T1)
    expect(first).toBe(P)
    expect(second).toBe(`${INS()}&nbsp;</ins>`)
    expect(shown(second)).toBe('')
    expect(type(second, 'New clause.', T1)).toBe(`${INS()}New clause.</ins>`)
  })

  it('in the middle: the moved words struck in the first and a new paragraph wholly inserted with them; rejecting restores the paragraph exactly', () => {
    const at = 'The term is 60 days.'.length
    const { first, second } = trackedSplit({ md: P }, at, ME, T1)
    expect(first).toBe(`The term is 60 days.${DEL()} Either party may end it.</del>`)
    expect(second).toBe(`${INS()}Either party may end it.</ins>`)
    expect(shown(first)).toBe('The term is 60 days.')
    expect(shown(second)).toBe('Either party may end it.')
    expect(settle(first, 'reject', T1)).toBe(P)
    expect(settle(second, 'reject', T1)).toBe('')
    expect(settle(first, 'accept', T1)).toBe('The term is 60 days.')
  })

  it('a moved part never joins an earlier deletion, so the split is rejected on its own', () => {
    const md = `The term is 60 days.${DEL(T0)} Old.</del> Either party may end it.`
    const { first } = trackedSplit({ md }, 'The term is 60 days.'.length, ME, T1)
    expect(settle(first, 'reject', T1)).toBe(md)
  })

  it('words after the caret that are a suggested change are refused: rejecting would lose them', () => {
    expect(() => trackedSplit({ md: `Ab ${INS(T0)}cd</ins>` }, 1, ME, T1)).toThrow(SPLIT_MOVES_A_SUGGESTION)
    expect(() => trackedSplit({ md: `Ab ${ROGER_INS}cd</ins>` }, 1, ME, T1)).toThrow(SPLIT_MOVES_A_SUGGESTION)
  })
})

describe('joining two paragraphs with Track changes on: the reverse of Enter', () => {
  it('the joined words inserted at the end of the first, the second wholly struck; rejecting both restores them', () => {
    const a = 'The term is 60 days.'
    const b = '## Either party may end it.'
    const { first, second } = trackedJoin({ md: a }, { md: b, heading: 2 }, ME, T1)
    expect(first).toBe(`The term is 60 days.${INS()}Either party may end it.</ins>`)
    expect(second).toBe(`## ${DEL()}Either party may end it.</del>`)
    expect(settle(first!, 'reject', T1)).toBe(a)
    expect(settle(second!, 'reject', T1)).toBe(b)
  })

  it('a paragraph Enter made in the middle, joined back, restores the first exactly and the new one goes', () => {
    const P = 'The term is 60 days. Either party may end it.'
    const split = trackedSplit({ md: P }, 'The term is 60 days.'.length, ME, T1)
    expect(trackedJoin({ md: split.first }, { md: split.second }, ME, T1)).toEqual({ first: P, second: null })
  })

  it('an empty paragraph Enter made, joined back, just goes', () => {
    expect(trackedJoin({ md: 'Abc' }, { md: `${INS()}&nbsp;</ins>` }, ME, T1)).toEqual({ first: null, second: null })
  })

  it('a paragraph holding someone’s suggestion is not joined', () => {
    expect(() => trackedJoin({ md: 'Abc' }, { md: `De ${ROGER_INS}f</ins>` }, ME, T1)).toThrow(JOIN_HOLDS_A_SUGGESTION)
  })
})

describe('legal-template-suggestion.r.shown-as-word-shows-tracked-changes: the runs the page draws', () => {
  it('struck words in place, inserted words marked, each with who and when', () => {
    const md = `The term is ${DEL()}60</del>${INS()}30</ins> days.`
    expect(tcSegments(md)).toEqual([
      { text: 'The term is ', kind: 'plain' },
      { text: '60', kind: 'del', author: { by: ME.by, name: 'Matt Rivera', at: T1, kind: 'person' } },
      { text: '30', kind: 'ins', author: { by: ME.by, name: 'Matt Rivera', at: T1, kind: 'person' } },
      { text: ' days.', kind: 'plain' },
    ])
    expect(tcSegments('No marks here.')).toBeNull()
  })

  it('the shown runs always read as the page’s words', () => {
    const md = `${DEL()}Old </del>The term${DEL()} ends</del>`
    const segs = tcSegments(md)!
    expect(segs.filter((s) => s.kind !== 'del').map((s) => s.text).join('')).toBe(shown(md))
  })
})

describe('reject restores exactly, accept gives the typed words (any typing, many saves)', () => {
  // a small seeded random, so a failure can be found again
  const rand = (seed: number) => () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31), seed / 2 ** 31)
  const WORDS = ['and', 'the', 'party', '30', 'x', 'notice', 'days']
  const STARTS = ['The term is 60 days. Either party may end it on notice.', 'The **term** is [60 days](https://x.test) from the *date* signed.', '## Confidentiality and notice']

  for (const [n, start] of STARTS.entries()) {
    it(`start ${n + 1}: after every save the page’s words are the typed ones, and rejecting all of the person’s marks gives the start back`, () => {
      const r = rand(17 + n)
      const heading = start.startsWith('## ') ? 2 : undefined
      let md = start
      let refused = 0
      for (let step = 0; step < 60; step++) {
        const was = shown(md)
        const i = Math.floor(r() * (was.length + 1))
        const j = Math.min(was.length, i + Math.floor(r() * 6))
        const roll = r()
        const word = WORDS[Math.floor(r() * WORDS.length)]!
        const text = roll < 0.4 ? `${was.slice(0, i)}${word} ${was.slice(i)}` : roll < 0.7 ? was.slice(0, i) + was.slice(j) : `${was.slice(0, i)}${word}${was.slice(j)}`
        let next: string | null
        try {
          next = trackedMdForWords({ md, heading }, text, ME, String(Number(T0) + step))
        } catch {
          // refused with its reason (a link's words): nothing written
          refused++
          continue
        }
        if (next == null) continue
        md = next
        expect(shown(md).replace(/\s+/g, ' ').trim()).toBe(text.replace(/\s+/g, ' ').trim())
        expect(settle(md, 'reject')).toBe(start)
        // a plain paragraph reads as typed once accepted (with marks around, how accepting reads them is the server's)
        if (n !== 1) expect(shown(settle(md, 'accept')).replace(/\s+/g, ' ').trim()).toBe(text.replace(/\s+/g, ' ').trim())
      }
      expect(refused).toBeLessThan(30)
    })
  }
})
