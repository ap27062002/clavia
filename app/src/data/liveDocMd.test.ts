import { describe, expect, it } from 'vitest'
import { blockToHtml, cleanStyle, elementToMd, idsWritten, inlineToHtml, planSave, readFullDoc, runsOf, runsToHtml, sameWords, likeness, mainSize, blockToHtmlSized, type MiniNode } from '@/data/liveDocMd'

// A tiny stand-in for the DOM: tests run in node, with no browser (vitest.config.ts).
const t = (text: string): MiniNode => ({ nodeType: 3, nodeName: '#text', textContent: text, childNodes: [] })
const e = (name: string, children: MiniNode[], attrs: Record<string, string> = {}): MiniNode => ({
  nodeType: 1,
  nodeName: name.toUpperCase(),
  textContent: children.map((c) => c.textContent ?? '').join(''),
  childNodes: children,
  getAttribute: (k) => attrs[k] ?? null,
})

describe('blockToHtml: a block of the doc as the page draws it', () => {
  it('keeps bold, italics, strike and links, as markup the next words take on', () => {
    expect(blockToHtml('b1', '**Donate:** a *small* ~~big~~ sum [here](https://x.test/d)')).toBe(
      '<p data-id="b1"><strong>Donate:</strong> a <em>small</em> <s>big</s> sum <a href="https://x.test/d">here</a></p>',
    )
  })
  it('draws a heading one level under the page title, keeping its size', () => {
    expect(blockToHtml('h', '## Where does it come from?')).toBe('<h3 data-id="h">Where does it come from?</h3>')
    expect(blockToHtml('h', '### **The standard passage**')).toBe('<h4 data-id="h"><strong>The standard passage</strong></h4>')
  })
  it('draws a list as a list', () => {
    expect(blockToHtml('l', '- one\n- **two**')).toBe('<ul data-id="l"><li>one</li><li><strong>two</strong></li></ul>')
    expect(blockToHtml('l', '1. one\n2. two')).toBe('<ol data-id="l"><li>one</li><li>two</li></ol>')
  })
  it('shows a table without letting it be typed into', () => {
    expect(blockToHtml('t', '| a | b |\n| --- | --- |')).toContain('contenteditable="false"')
  })
  it('escapes the document, so it can put no markup or script on the page', () => {
    expect(blockToHtml('x', '<img src=x onerror=alert(1)> & "q"')).toBe('<p data-id="x">&lt;img src=x onerror=alert(1)&gt; &amp; &quot;q&quot;</p>')
    expect(inlineToHtml('[go](javascript:void0)')).toBe('go')
    expect(blockToHtml('"><script>', 'x')).toBe('<p data-id="&quot;&gt;&lt;script&gt;">x</p>')
  })
  it('keeps an escaped marker as the character', () => {
    expect(inlineToHtml('a \\*star\\* b')).toBe('a *star* b')
  })
})

describe('elementToMd: a page element back into the block’s markdown', () => {
  it('writes bold, italics, strike and links back', () => {
    const p = e('p', [e('strong', [t('Donate:')]), t(' a '), e('em', [t('small')]), t(' '), e('s', [t('big')]), t(' '), e('a', [t('here')], { href: 'https://x.test/d' })])
    expect(elementToMd(p)).toBe('**Donate:** a _small_ ~~big~~ [here](https://x.test/d)')
  })
  it('writes words typed into bold as bold (the browser puts them inside the <b>)', () => {
    expect(elementToMd(e('p', [e('b', [t('Bold and typed next')]), t(' plain')]))).toBe('**Bold and typed next** plain')
  })
  it('writes a heading at its level, and a heading made from the toolbar', () => {
    expect(elementToMd(e('h3', [t('Where it comes from')]))).toBe('## Where it comes from')
    expect(elementToMd(e('h2', [t('Title')]))).toBe('# Title')
  })
  it('writes lists line by line', () => {
    expect(elementToMd(e('ul', [e('li', [t('one')]), e('li', [e('b', [t('two')])])]))).toBe('- one\n- **two**')
    expect(elementToMd(e('ol', [e('li', [t('one')]), e('li', [t('two')])]))).toBe('1. one\n2. two')
  })
  it('keeps typed markdown characters as words', () => {
    expect(elementToMd(e('p', [t('2 * 3 = 6 and a_b')]))).toBe('2 \\* 3 = 6 and a\\_b')
    expect(elementToMd(e('p', [t('1. Term')]))).toBe('\\1. Term')
  })
  it('keeps spaces outside the markers, so typed italics stay italic', () => {
    expect(elementToMd(e('p', [t('Rackham.'), e('i', [t('\u00a0italic tail')])]))).toBe('Rackham. _italic tail_')
  })
  it('reads a list the browser left inside a paragraph as a list (Chrome: <p><ul>…)', () => {
    expect(elementToMd(e('p', [e('ul', [e('li', [e('strong', [t('Translations:')]), t(' Can you help')])])]))).toBe('- **Translations:** Can you help')
    expect(elementToMd(e('p', [t('Intro'), e('ul', [e('li', [t('one')])])]))).toBe('Intro\n\n- one')
  })
  it('reads an empty paragraph as nothing', () => {
    expect(elementToMd(e('p', [e('br', [])]))).toBe('')
  })
  it('round-trips what blockToHtml drew (same words, same formatting)', () => {
    // drawn: <p><strong>Donate:</strong> give <em>now</em></p>
    expect(elementToMd(e('p', [e('strong', [t('Donate:')]), t(' give '), e('em', [t('now')])]))).toBe('**Donate:** give _now_')
  })
})

describe('runsOf: which page elements stand where each block stood', () => {
  const known = new Set(['a', 'b'])
  it('puts a paragraph made by Enter into the run of the block it came from', () => {
    // Enter copies the element, data-id and all — or makes one with none
    expect(runsOf([{ id: 'a', md: 'x' }, { id: 'a', md: 'y' }, { md: 'z' }, { id: 'b', md: 'w' }], known)).toEqual([
      { id: 'a', els: [0, 1, 2] },
      { id: 'b', els: [3] },
    ])
  })
  it('puts words above the first block into the first run', () => {
    expect(runsOf([{ md: 'new' }, { id: 'a', md: 'x' }], known)).toEqual([{ id: 'a', els: [0, 1] }])
  })
})

describe('planSave: the ops for what changed', () => {
  const base = [
    { id: 'a', hash: 'ha', md: 'First' },
    { id: 'b', hash: 'hb', md: 'Second' },
    { id: 'c', hash: 'hc', md: 'Third' },
  ]
  it('sends nothing when nothing changed', () => {
    expect(planSave(3, base, [{ id: 'a', md: 'First' }, { id: 'b', md: 'Second' }, { id: 'c', md: 'Third' }]).body.ops).toEqual([])
  })
  it('replaces one changed block, guarded by its revision and hash', () => {
    const plan = planSave(3, base, [{ id: 'a', md: '**First** edited' }, { id: 'b', md: 'Second' }, { id: 'c', md: 'Third' }])
    expect(plan.body).toEqual({
      readRevision: 3,
      ops: [{ op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: '**First** edited' }, ifRev: 3, ifHash: 'ha' }],
    })
    expect(plan.sent).toEqual([{ id: 'a', els: [0], mds: ['**First** edited'] }])
  })
  it('turns Enter in the middle of a block into a replace with two paragraphs', () => {
    const plan = planSave(3, base, [{ id: 'a', md: 'Fir' }, { id: 'a', md: 'st' }, { id: 'b', md: 'Second' }, { id: 'c', md: 'Third' }])
    expect(plan.body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'Fir\n\nst' }, ifRev: 3, ifHash: 'ha' },
    ])
    expect(plan.sent[0].els).toEqual([0, 1])
  })
  it('turns Backspace joining two blocks into a replace and a delete', () => {
    const plan = planSave(3, base, [{ id: 'a', md: 'FirstSecond' }, { id: 'c', md: 'Third' }])
    expect(plan.body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'FirstSecond' }, ifRev: 3, ifHash: 'ha' },
      { op: 'delete', target: { kind: 'blocks', ids: ['b'] }, ifRev: 3, ifHash: 'hb' },
    ])
  })
  it('deletes a block emptied on the page', () => {
    expect(planSave(3, base, [{ id: 'a', md: 'First' }, { id: 'b', md: '' }, { id: 'c', md: 'Third' }]).body.ops).toEqual([
      { op: 'delete', target: { kind: 'blocks', ids: ['b'] }, ifRev: 3, ifHash: 'hb' },
    ])
  })
  it('adds the words of a document that had none at the end', () => {
    expect(planSave(1, [], [{ md: 'Hello' }, { md: 'World' }]).body.ops).toEqual([
      { op: 'insert', at: 'end', with: { kind: 'markdown', content: 'Hello\n\nWorld' }, ifRev: 1 },
    ])
  })
})

describe('idsWritten', () => {
  it('reads the new ids of a replace (run 6ae9cd0bbba33f5ffe0656ef) and of an insert (run 6ae9faba15988a654a18a62b)', () => {
    expect(idsWritten({ ok: true, newIds: ['a'], replaced: { a: ['a'] } }, 'a')).toEqual(['a'])
    expect(idsWritten({ ok: true, newIds: ['n1', 'n2'] })).toEqual(['n1', 'n2'])
    expect(idsWritten({ ok: true })).toEqual([])
  })
})

describe('readFullDoc', () => {
  it('reads every tab’s blocks in order (run 6ae9ccfc03b6cd105e9169f4)', () => {
    const body = { revision: 1, doc: { tabs: [{ id: 't1', blocks: [{ id: 'a', type: 'markdown', content: 'Vinay check' }, { id: 'b', content: '## H' }] }] } }
    expect(readFullDoc(body)).toEqual([
      { id: 'a', md: 'Vinay check' },
      { id: 'b', md: '## H' },
    ])
    expect(readFullDoc({})).toBeNull()
  })
})

describe('a Word run’s size and weight, kept through a save (diff.docx: bold "Empty", 28pt "xdwedew")', () => {
  it('draws the runs of a Word paragraph with their bold and size', () => {
    expect(runsToHtml([{ text: 'Empty ', bold: true, size: 11 }, { text: 'xdwedew', size: 28 }])).toBe(
      '<span style="font-size:11pt"><strong>Empty </strong></span><span style="font-size:28pt">xdwedew</span>',
    )
  })
  it('joins runs that look the same', () => {
    expect(runsToHtml([{ text: 'a', size: 11 }, { text: 'b', size: 11 }])).toBe('<span style="font-size:11pt">ab</span>')
  })
  it('writes a sized run back with its size, and the bold inside it as bold', () => {
    const p = e('p', [
      e('span', [e('strong', [t('Empty and more')])], { style: 'font-size:11pt' }),
      t(' '),
      e('span', [t('xdwedew typed')], { style: 'font-size:28pt' }),
    ])
    expect(elementToMd(p)).toBe('<span style="font-size:11pt">**Empty and more**</span> <span style="font-size:28pt">xdwedew typed</span>')
  })
  it('draws that markdown back with the same size and bold', () => {
    expect(blockToHtml('d', '<span style="font-size:11pt">**Empty and more**</span> <span style="font-size:28pt">xdwedew typed</span>')).toBe(
      '<p data-id="d"><span style="font-size:11pt"><strong>Empty and more</strong></span> <span style="font-size:28pt">xdwedew typed</span></p>',
    )
  })
  it('keeps underline', () => {
    expect(elementToMd(e('p', [e('u', [t('under')])]))).toBe('<u>under</u>')
    expect(blockToHtml('u', '<u>under</u>')).toBe('<p data-id="u"><u>under</u></p>')
  })
  it('keeps only a size, a weight and a slant from a style', () => {
    expect(cleanStyle('font-size:28pt; color:red; background:url(x); font-weight:bold')).toBe('font-size:28pt;font-weight:700')
    expect(blockToHtml('x', '<span style="background:url(javascript:1)">a</span>')).toBe('<p data-id="x"><span>a</span></p>')
    expect(blockToHtml('x', '<span onclick="x()">a</span>')).toBe('<p data-id="x">&lt;span onclick=&quot;x()&quot;&gt;a</span></p>')
  })
  it('matches a Word paragraph to a block by its words', () => {
    expect(sameWords('Empty  xdwedew', 'Empty xdwedew ')).toBe(true)
    expect(sameWords('Empty', 'empty')).toBe(false)
  })
})

describe('a block edited since the upload keeps the look of the line it came from', () => {
  it('finds the line by likeness', () => {
    expect(likeness('Empxdty', 'Empty')).toBeGreaterThanOrEqual(0.5)
    expect(likeness('xdwedewxdxsxsx', 'xdwedew')).toBeGreaterThanOrEqual(0.5)
    expect(likeness('Empxdty', 'xdwedew')).toBeLessThan(0.5)
  })
  it('takes the size most of the line is in', () => {
    expect(mainSize([{ text: 'xdwedew', size: 28 }, { text: ' ', size: 11 }])).toBe(28)
  })
  it('drops the line-break marks left at the end of a block, escaped or not', () => {
    expect(blockToHtml('a', '**Empty**\\')).toBe('<p data-id="a"><strong>Empty</strong></p>')
    expect(blockToHtml('a', '**Empty**\\\\')).toBe('<p data-id="a"><strong>Empty</strong></p>')
  })
  it('draws the edited block in that size, with its own bold', () => {
    expect(blockToHtmlSized('a', '**Empxdty**\\', 11)).toBe('<p data-id="a"><span style="font-size:11pt"><strong>Empxdty</strong></span></p>')
    expect(blockToHtmlSized('b', 'xdwedewxdxsxsx', 28)).toBe('<p data-id="b"><span style="font-size:28pt">xdwedewxdxsxsx</span></p>')
  })
})

describe('review fixes (LB-76)', () => {
  const base = [
    { id: 'a', hash: 'ha', md: 'First' },
    { id: 'b', hash: 'hb', md: 'Second' },
  ]
  it('never deletes every block when no element names one: the words go onto the first', () => {
    const plan = planSave(3, base, [{ md: 'All new words' }])
    expect(plan.body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'All new words' }, ifRev: 3, ifHash: 'ha' },
      { op: 'delete', target: { kind: 'blocks', ids: ['b'] }, ifRev: 3, ifHash: 'hb' },
    ])
  })
  it('keeps code inside a link’s words', () => {
    expect(inlineToHtml('[`x`](https://a.test)')).toBe('<a href="https://a.test"><code>x</code></a>')
  })
  it('keeps a typed < as a character, not markup', () => {
    expect(elementToMd(e('p', [t('<u>not underline</u>')]))).toBe('\\<u>not underline\\</u>')
    expect(blockToHtml('x', '\\<u>not underline\\</u>')).toBe('<p data-id="x">&lt;u&gt;not underline&lt;/u&gt;</p>')
  })
})

describe('final review fixes (LB-76)', () => {
  it('leaves an untouched empty block (a spacer line from Word) alone', () => {
    const base = [
      { id: 'a', hash: 'ha', md: 'First' },
      { id: 's', hash: 'hs', md: '' },
      { id: 'b', hash: 'hb', md: 'Second' },
    ]
    expect(planSave(3, base, [{ id: 'a', md: 'First edited' }, { id: 's', md: '' }, { id: 'b', md: 'Second' }]).body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'First edited' }, ifRev: 3, ifHash: 'ha' },
    ])
  })
  it('still removes a block the reader emptied', () => {
    expect(planSave(3, [{ id: 'a', hash: 'ha', md: 'Words' }], [{ id: 'a', md: '' }]).body.ops).toEqual([
      { op: 'delete', target: { kind: 'blocks', ids: ['a'] }, ifRev: 3, ifHash: 'ha' },
    ])
  })
  it('shows an image or a list inside a list without letting it be typed into', () => {
    expect(blockToHtml('i', '![logo](https://x.test/a.png)')).toContain('contenteditable="false"')
    expect(blockToHtml('l', '- one\n  - nested')).toContain('contenteditable="false"')
  })
})

describe('QA fixes (LB-76, 2026-11-04)', () => {
  it('writes italic next to bold so it reads back (no stray asterisks)', () => {
    const p = e('p', [t('Adjacent test '), e('i', [t('abc')]), e('b', [t('def')]), t(' end')])
    const md = elementToMd(p)
    expect(md).toBe('Adjacent test _abc_**def** end')
    expect(blockToHtml('x', md)).toBe('<p data-id="x">Adjacent test <em>abc</em><strong>def</strong> end</p>')
  })
  it('keeps a size the browser wrote in px, as pt', () => {
    expect(elementToMd(e('p', [e('span', [t('big')], { style: 'font-size: 14.6667px;' })]))).toBe('<span style="font-size:11pt">big</span>')
    expect(cleanStyle('font-size:14px')).toBe('font-size:10.5pt')
  })
  it('keeps a Word list item with a line break inside as a list', () => {
    expect(blockToHtml('l', '1. Jxnsdhjbshj\\\n   Dzxak\n2. Q21')).toBe('<ol data-id="l"><li>Jxnsdhjbshj<br>Dzxak</li><li>Q21</li></ol>')
  })
  it('draws a line break inside a paragraph as a break, not a backslash', () => {
    expect(blockToHtml('p', '**Empty**\\\nxdwedew')).toBe('<p data-id="p"><strong>Empty</strong><br>xdwedew</p>')
  })
})
