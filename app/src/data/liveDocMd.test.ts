import { describe, expect, it } from 'vitest'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import {
  drawBlock,
  balance,
  blockToHtml,
  blockStyle,
  cleanStyle,
  elementToMd,
  idsWritten,
  inlineToHtml,
  planSave,
  readFullDoc,
  runsOf,
  runsToHtml,
  sameWords,
  likeness,
  mainSize,
  blockToHtmlSized,
  paraLook,
  withLook,
  drawPage,
  tcAuthor,
  paraSpace,
  runColor,
  bigGaps,
  cellLook,
  pairTabs,
  nextWord,
  lineSpacing,
  tabGapsOf,
  gapWidth,
  hiddenBlank,
  withBlanks,
  normInk,
  inlineToMd,
  clashRoomCss,
  cellFill,
  type MiniNode,
} from '@/data/liveDocMd'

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
  it('draws a table as a table, its header and cells as in the file, not as its | marks (LB-506)', () => {
    const md = '| Item | **Fee** |\n| --- | :---: |\n| Hosting | $10 \\| month |\n| <b>x</b> | 2 |'
    expect(blockToHtml('t', md)).toBe(
      '<div data-id="t" contenteditable="false" class="rqp-live-fixed" data-md="| Item | **Fee** |\n| --- | :---: |\n| Hosting | $10 \\| month |\n| &lt;b&gt;x&lt;/b&gt; | 2 |" title="Tables are not edited here yet.">' +
        '<table><thead><tr><th>Item</th><th><strong>Fee</strong></th></tr></thead>' +
        '<tbody><tr><td>Hosting</td><td>$10 | month</td></tr><tr><td>&lt;b&gt;x&lt;/b&gt;</td><td>2</td></tr></tbody></table></div>',
    )
  })
  it('reads a table or an image back exactly as it was stored, so typing elsewhere never rewrites it', () => {
    const md = '| a | b |\n| --- | --- |\n| 1 | 2 |'
    const drawn = e('div', [e('table', [t('a b 1 2')])], { contenteditable: 'false', 'data-md': md })
    expect(elementToMd(drawn)).toBe(md)
    expect(elementToMd(e('div', [t('![logo](https://x.test/a.png)')], { contenteditable: 'false', 'data-md': '![logo](https://x.test/a.png)' }))).toBe(
      '![logo](https://x.test/a.png)',
    )
  })
  it('keeps the number a numbered list starts at, drawn and read back (LB-506)', () => {
    expect(blockToHtml('l', '3. Confidentiality\n4. Term')).toBe('<ol data-id="l" start="3"><li>Confidentiality</li><li>Term</li></ol>')
    expect(elementToMd(e('ol', [e('li', [t('Confidentiality')]), e('li', [t('Term')])], { start: '3' }))).toBe('3. Confidentiality\n4. Term')
    expect(blockToHtml('l', '1. one')).toBe('<ol data-id="l"><li>one</li></ol>')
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
    expect(elementToMd(e('p', [t('1. Term')]))).toBe('1\\. Term')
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
    // the close with no open is dropped (`balance`)
    expect(blockToHtml('x', '<span onclick="x()">a</span>')).toBe('<p data-id="x">&lt;span onclick=&quot;x()&quot;&gt;a</p>')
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

describe('tracked changes kept through a save (LB-76 step 1)', () => {
  const ins = (kids: MiniNode[], a: Record<string, string> = {}) => e('ins', kids, { class: 'tc', ...a })
  const del = (kids: MiniNode[], a: Record<string, string> = {}) => e('del', kids, { class: 'tc', ...a })
  // Clavia's marks here; a person's draw the same way, without data-kind (below)
  const who = { 'data-by': '106758', 'data-name': 'Roger Bennett', 'data-at': '1762250000000', 'data-kind': 'clavia' }

  it('writes an insertion and a deletion with who and when, and draws them back the same', () => {
    const p = e('p', [t('Pay in '), del([t('30')], who), ins([t('45')], who), t(' days')])
    const md = elementToMd(p)
    expect(md).toBe(
      'Pay in <del data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">30</del><ins data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">45</ins> days',
    )
    expect(blockToHtml('b', md)).toBe(
      '<p data-id="b">Pay in <del class="tc" data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">30</del><ins class="tc" data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">45</ins> days</p>',
    )
  })
  it('keeps Clavia’s changes as Clavia’s', () => {
    const md = elementToMd(e('p', [ins([t('mutual')], { 'data-kind': 'clavia', 'data-at': '5' })]))
    expect(md).toBe('<ins data-at="5" data-kind="clavia">mutual</ins>')
    expect(blockToHtml('c', md)).toBe('<p data-id="c"><ins class="tc" data-at="5" data-kind="clavia">mutual</ins></p>')
  })
  it('keeps bold inside an insertion, and an insertion inside bold', () => {
    const md = elementToMd(e('p', [ins([e('b', [t('Net')]), t(' 45')], who), t(' and '), e('strong', [ins([t('firm')], who)])]))
    expect(md).toBe(
      '<ins data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">**Net** 45</ins> and **<ins data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">firm</ins>**',
    )
    expect(blockToHtml('b', md)).toBe(
      '<p data-id="b"><ins class="tc" data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia"><strong>Net</strong> 45</ins> and <strong><ins class="tc" data-by="106758" data-name="Roger Bennett" data-at="1762250000000" data-kind="clavia">firm</ins></strong></p>',
    )
  })
  it('drops a mark with no words, keeps a comparison’s plain del as strike, and drops a plain ins', () => {
    expect(elementToMd(e('p', [t('a'), ins([], who), t('b')]))).toBe('ab')
    expect(elementToMd(e('p', [e('del', [t('old')])]))).toBe('~~old~~')
    expect(elementToMd(e('p', [e('ins', [t('new')])]))).toBe('new')
  })
  it('is stable: the page drawn from the markdown reads back as the same markdown', () => {
    const md = 'A <del data-by="1" data-at="2" data-kind="clavia">b</del> c'
    expect(blockToHtml('x', md)).toBe('<p data-id="x">A <del class="tc" data-by="1" data-at="2" data-kind="clavia">b</del> c</p>')
    expect(elementToMd(e('p', [t('A '), del([t('b')], { 'data-by': '1', 'data-at': '2', 'data-kind': 'clavia' }), t(' c')]))).toBe(md)
  })
  it('escapes a name with quotes, markup or a backslash, on the page and in the markdown', () => {
    const name = '"><script>alert(1)</script> O\'Neil \\ *x*'
    const md = elementToMd(e('p', [ins([t('w')], { 'data-by': '7', 'data-name': name, 'data-kind': 'clavia' })]))
    expect(md).toBe('<ins data-by="7" data-name="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt; O\'Neil &#92; *x*" data-kind="clavia">w</ins>')
    const html = blockToHtml('n', md)
    expect(html).not.toContain('<script')
    expect(html).toBe(
      '<p data-id="n"><ins class="tc" data-by="7" data-name="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt; O\'Neil &#92; *x*" data-kind="clavia">w</ins></p>',
    )
  })
  it('turns anything else that looks like a mark into words', () => {
    // the open tag is words, and its close, with nothing open, is dropped
    expect(blockToHtml('x', '<ins onclick="x()">a</ins>')).toBe('<p data-id="x">&lt;ins onclick=&quot;x()&quot;&gt;a</p>')
    expect(blockToHtml('x', '<ins data-name="a" onmouseover="x()">a</ins>')).toBe(
      '<p data-id="x">&lt;ins data-name=&quot;a&quot; onmouseover=&quot;x()&quot;&gt;a</p>',
    )
    expect(blockToHtml('x', '<del style="color:red">a</del>')).toBe('<p data-id="x">&lt;del style=&quot;color:red&quot;&gt;a</p>')
    expect(blockToHtml('x', '<mark class="x">a</mark>')).toBe('<p data-id="x">&lt;mark class=&quot;x&quot;&gt;a</p>')
  })
  it('keeps only author values of the right shape', () => {
    const got = (a: Record<string, string>) => tcAuthor((k) => a[k])
    expect(got({ 'data-by': '12 onclick=x', 'data-at': 'soon', 'data-kind': 'robot', 'data-name': '  ' })).toEqual({})
    expect(got({ 'data-by': '12', 'data-at': '34', 'data-kind': 'person', 'data-name': 'A\u0000B' })).toEqual({
      by: '12',
      at: '34',
      kind: 'person',
      name: 'AB',
    })
    expect(blockToHtml('x', '<ins data-by="1x" data-at="9" data-kind="clavia">a</ins>')).toBe(
      '<p data-id="x"><ins class="tc" data-at="9" data-kind="clavia">a</ins></p>',
    )
  })
  it('keeps a typed <ins> as words', () => {
    const md = elementToMd(e('p', [t('<ins data-by="1">x</ins>')]))
    expect(md).toBe('\\<ins data-by="1">x\\</ins>')
    expect(blockToHtml('x', md)).toBe('<p data-id="x">&lt;ins data-by=&quot;1&quot;&gt;x&lt;/ins&gt;</p>')
  })
})

describe('highlight kept through a save (LB-76 step 1)', () => {
  it('writes the browser’s highlight (a background colour) as <mark>, and draws it back', () => {
    const md = elementToMd(e('p', [t('Key '), e('span', [t('term')], { style: 'background-color: rgb(244, 240, 138);' })]))
    expect(md).toBe('Key <mark>term</mark>')
    expect(blockToHtml('h', md)).toBe('<p data-id="h">Key <mark>term</mark></p>')
    expect(elementToMd(e('p', [t('Key '), e('mark', [t('term')])]))).toBe(md)
  })
  it('drops a cleared highlight', () => {
    expect(elementToMd(e('p', [e('span', [t('term')], { style: 'background-color: transparent;' })]))).toBe('term')
  })
  it('keeps a size and a highlight on one run', () => {
    expect(elementToMd(e('p', [e('span', [t('big')], { style: 'font-size: 14pt; background-color: yellow' })]))).toBe(
      '<span style="font-size:14pt"><mark>big</mark></span>',
    )
  })
})

describe('alignment and indent kept through a save (LB-76 step 1)', () => {
  it('writes a centred, indented paragraph as a small wrapper, and draws it back', () => {
    const md = elementToMd(e('p', [e('b', [t('Title')]), t(' line')], { style: 'text-align: center; margin-left: 72px;' }))
    expect(md).toBe('<p style="text-align:center;margin-left:72px">**Title** line</p>')
    expect(blockToHtml('a', md)).toBe('<p data-id="a" style="text-align:center;margin-left:72px"><strong>Title</strong> line</p>')
    expect(elementToMd(e('p', [e('strong', [t('Title')]), t(' line')], { style: 'text-align:center;margin-left:72px' }))).toBe(md)
  })
  it('keeps a heading as a markdown heading, without its alignment (the Doc API outline reads it as a heading)', () => {
    expect(elementToMd(e('h3', [t('Terms')], { style: 'text-align: right;' }))).toBe('## Terms')
    // a raw heading wrapper is not one this editor writes: it is words
    expect(blockToHtml('h', '<h3 style="text-align:right">Terms</h3>')).toBe('<p data-id="h">&lt;h3 style=&quot;text-align:right&quot;&gt;Terms&lt;/h3&gt;</p>')
  })
  it('writes a left-aligned, unindented block as before', () => {
    expect(elementToMd(e('p', [t('- not a list')], { style: 'text-align: left; margin-left: 0px' }))).toBe('\\- not a list')
  })
  it('keeps only an alignment and an indent, in one spelling', () => {
    expect(blockStyle('margin-left: 40px; text-align: CENTER; color: red; background: url(javascript:1)')).toBe('text-align:center;margin-left:40px')
    expect(blockStyle('padding-left: 18pt')).toBe('margin-left:24px')
    expect(blockStyle('margin-left: 99999px')).toBe('margin-left:480px')
    expect(blockStyle('text-align: expression(alert(1))')).toBe('')
    expect(blockToHtml('x', '<p style="text-align:center;background:url(javascript:1)">a</p>')).toBe('<p data-id="x" style="text-align:center">a</p>')
    expect(blockToHtml('x', '<p style="color:red">a</p>')).toBe('<p data-id="x">a</p>')
  })
  it('turns any other wrapper into words', () => {
    expect(blockToHtml('x', '<p style="text-align:center" onclick="x()">a</p>')).toBe(
      '<p data-id="x">&lt;p style=&quot;text-align:center&quot; onclick=&quot;x()&quot;&gt;a&lt;/p&gt;</p>',
    )
    expect(blockToHtml('x', '<div style="text-align:center">a</div>')).toBe('<p data-id="x">&lt;div style=&quot;text-align:center&quot;&gt;a&lt;/div&gt;</p>')
    expect(blockToHtml('x', '<p style="text-align:center">a</p><script>alert(1)</script></p>')).toBe(
      '<p data-id="x" style="text-align:center">a&lt;/p&gt;&lt;script&gt;alert(1)&lt;/script&gt;</p>',
    )
  })
  it('sizes a wrapped block in its Word line’s size, keeping its alignment', () => {
    expect(blockToHtmlSized('a', '<p style="text-align:center">Mid</p>', 11)).toBe(
      '<p data-id="a" style="text-align:center"><span style="font-size:11pt">Mid</span></p>',
    )
  })
  it('saves nothing for an aligned block nobody touched', () => {
    const md = '<p style="text-align:center">Mid</p>'
    const drawn = elementToMd(e('p', [t('Mid')], { style: 'text-align:center' }))
    expect(planSave(2, [{ id: 'a', hash: 'h', md: drawn }], [{ id: 'a', md }]).body.ops).toEqual([])
  })
})

describe('fix round (LB-76 step 1)', () => {
  it('writes a highlight set on bold, italic, underline or strike as <mark>', () => {
    const hl = { style: 'background-color: rgb(244, 240, 138)' }
    expect(
      elementToMd(e('p', [e('strong', [t('a')], hl), t(' '), e('em', [t('b')], hl), t(' '), e('u', [t('c')], hl), t(' '), e('strike', [t('d')], hl)])),
    ).toBe('<mark>**a**</mark> <mark>_b_</mark> <mark><u>c</u></mark> <mark>~~d~~</mark>')
    expect(blockToHtml('x', '<mark>**a**</mark>')).toBe('<p data-id="x"><mark><strong>a</strong></mark></p>')
    expect(elementToMd(e('p', [e('em', [t('b')], { style: 'background-color: transparent' })]))).toBe('_b_')
  })
  it('drops a NUL in the document, so it cannot pick out held markup', () => {
    expect(inlineToHtml('a\u00000\u0000b')).toBe('a0b')
    expect(blockToHtml('x', '\u00009\u0000 <u>u</u>')).toBe('<p data-id="x">9 <u>u</u></p>')
  })
  it('closes every tag a block opens, so it never runs on into the next block', () => {
    expect(blockToHtml('a', '<u>open underline')).toBe('<p data-id="a"><u>open underline</u></p>')
    expect(blockToHtml('a', '<mark>x <span style="font-size:11pt">y')).toBe('<p data-id="a"><mark>x <span style="font-size:11pt">y</span></mark></p>')
    expect(blockToHtml('a', 'x</u></mark></span> y')).toBe('<p data-id="a">x y</p>')
    expect(blockToHtml('l', '- <u>one\n- two')).toBe('<ul data-id="l"><li><u>one</u></li><li>two</li></ul>')
  })
  it('keeps crossing tags well formed', () => {
    expect(balance('<u>a<em>b</u>c</em>')).toBe('<u>a<em>b</em></u><em>c</em>')
    expect(balance('a<br>b')).toBe('a<br>b')
  })
  it('writes a paragraph starting "1. " so it reads back with no backslash, and reads the old way too', () => {
    const md = elementToMd(e('p', [t('1. Definitions')]))
    expect(md).toBe('1\\. Definitions')
    expect(blockToHtml('d', md)).toBe('<p data-id="d">1. Definitions</p>')
    expect(blockToHtml('d', '\\1. Definitions')).toBe('<p data-id="d">1. Definitions</p>')
    expect(elementToMd(e('p', [t('2) Term')]))).toBe('2\\) Term')
  })
  it('saves a paragraph split by Enter whose copy kept the same id, and loses no words when a copy lands elsewhere', () => {
    const base = [
      { id: 'l', hash: 'hl', md: '- one' },
      { id: 'a', hash: 'ha', md: 'First' },
      { id: 'b', hash: 'hb', md: 'Second' },
    ]
    // Enter copied `a` onto its second half
    expect(
      planSave(3, base, [
        { id: 'l', md: '- one' },
        { id: 'a', md: 'Fi' },
        { id: 'a', md: 'rst' },
        { id: 'b', md: 'Second' },
      ]).body.ops,
    ).toEqual([{ op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'Fi\n\nrst' }, ifRev: 3, ifHash: 'ha' }])
    // a copy of `a` after `b`: it is read with `b`, and `a` is written once
    const plan = planSave(3, base, [
      { id: 'l', md: '- one' },
      { id: 'a', md: 'First' },
      { id: 'b', md: 'Second' },
      { id: 'a', md: 'Third' },
    ])
    expect(plan.body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['b'] }, with: { kind: 'markdown', content: 'Second\n\nThird' }, ifRev: 3, ifHash: 'hb' },
    ])
    expect(plan.body.ops.filter((o) => 'target' in o && o.target.ids[0] === 'a')).toEqual([])
  })
})

describe('a blank line the reader adds is saved (LB-76 step 1, round 3)', () => {
  const base = [
    { id: 'a', hash: 'ha', md: 'First' },
    { id: 'b', hash: 'hb', md: 'Second' },
  ]
  it('saves Enter at the end of a paragraph, then nothing typed, as a blank line after it', () => {
    const plan = planSave(3, base, [{ id: 'a', md: 'First' }, { md: '' }, { id: 'b', md: 'Second' }])
    expect(plan.body.ops).toEqual([
      { op: 'replace', target: { kind: 'blocks', ids: ['a'] }, with: { kind: 'markdown', content: 'First\n\n&nbsp;' }, ifRev: 3, ifHash: 'ha' },
    ])
    // the base keeps what the page reads, so the blank line does not look changed next time
    expect(plan.sent[0].mds).toEqual(['First', ''])
  })
  it('draws a saved blank line as an empty paragraph, which reads back as nothing changed', () => {
    expect(blockToHtml('x', '&nbsp;')).toBe('<p data-id="x"><br></p>')
    expect(planSave(4, [{ id: 'x', hash: 'hx', md: '' }], [{ id: 'x', md: '' }]).body.ops).toEqual([])
  })
  it('still deletes a block whose words were all removed', () => {
    expect(planSave(3, base, [{ id: 'a', md: '' }, { md: '' }, { id: 'b', md: 'Second' }]).body.ops).toEqual([
      { op: 'delete', target: { kind: 'blocks', ids: ['a'] }, ifRev: 3, ifHash: 'ha' },
    ])
  })
  it('deletes an empty line taken off the page, and leaves one still on it alone', () => {
    const withSpacer = [...base, { id: 's', hash: 'hs', md: '' }]
    expect(
      planSave(3, withSpacer, [
        { id: 'a', md: 'First' },
        { id: 'b', md: 'Second' },
      ]).body.ops,
    ).toEqual([{ op: 'delete', target: { kind: 'blocks', ids: ['s'] }, ifRev: 3, ifHash: 'hs' }])
    expect(
      planSave(3, withSpacer, [
        { id: 'a', md: 'First' },
        { id: 'b', md: 'Second' },
        { id: 's', md: '' },
      ]).body.ops,
    ).toEqual([])
  })
  it('keeps a blank line between words in a document that had none', () => {
    expect(planSave(1, [], [{ md: 'Hello' }, { md: '' }, { md: 'World' }]).body.ops).toEqual([
      { op: 'insert', at: 'end', with: { kind: 'markdown', content: 'Hello\n\n&nbsp;\n\nWorld' }, ifRev: 1 },
    ])
  })
})

describe('stored tracked edits are drawn as marks, safely (LB-76)', () => {
  it('draws a person’s insertion and deletion as their marks', () => {
    expect(blockToHtml('b', 'Pay in <del data-by="1" data-at="2">30</del><ins data-by="1" data-at="2">45</ins> days')).toBe(
      '<p data-id="b">Pay in <del class="tc" data-by="1" data-at="2">30</del><ins class="tc" data-by="1" data-at="2">45</ins> days</p>',
    )
  })
  it('keeps the words of a deletion that is never closed, and closes it at the end of its block', () => {
    expect(inlineToHtml('keep <del data-by="1">gone and the rest')).toBe('keep <del class="tc" data-by="1">gone and the rest</del>')
  })
  it('draws a bare <del> (no who or when) as it was drawn before', () => {
    expect(blockToHtml('b', 'words <del>gone</del>')).toBe('<p data-id="b">words <del class="tc">gone</del></p>')
  })
  it('never reads a mark inside a code span', () => {
    expect(inlineToHtml('`<del data-by="1">x</del>` y')).toBe('<code>&lt;del data-by=&quot;1&quot;&gt;x&lt;/del&gt;</code> y')
  })
  it('keeps a backtick in a name out of the code reader', () => {
    const md = elementToMd(e('p', [t('a `b '), e('ins', [t('w')], { class: 'tc', 'data-kind': 'clavia', 'data-name': 'x`y' })]))
    expect(md).toBe('a \\`b <ins data-name="x&#96;y" data-kind="clavia">w</ins>')
    expect(blockToHtml('n', md)).toBe('<p data-id="n">a `b <ins class="tc" data-name="x&#96;y" data-kind="clavia">w</ins></p>')
  })
})

describe('a mark left straight on the page keeps its mark (LB-76, QA 2026-11-04)', () => {
  it('reads a loose Clavia deletion between blocks as a paragraph holding the deletion, not as real words', () => {
    const del = e('del', [t('twx')], { class: 'tc', 'data-kind': 'clavia', 'data-at': '5' })
    expect(elementToMd(del)).toBe('<del data-at="5" data-kind="clavia">twx</del>')
    expect(elementToMd(e('strong', [t('loose')]))).toBe('**loose**')
  })
})

describe('a person’s deletion inside Clavia’s insertion keeps where it came from (data-in)', () => {
  it('writes and draws data-in, digits only', () => {
    const md = elementToMd(e('p', [e('del', [t('el')], { class: 'tc', 'data-by': '7', 'data-at': '9', 'data-in': '5' })]))
    expect(md).toBe('<del data-by="7" data-at="9" data-in="5">el</del>')
    expect(blockToHtml('x', md)).toBe('<p data-id="x"><del class="tc" data-by="7" data-at="9" data-in="5">el</del></p>')
  })
  it('drops a data-in that is not digits, and never lets it carry markup', () => {
    expect(tcAuthor((k) => ({ 'data-in': '5" onclick="x()' })[k])).toEqual({})
    const html = blockToHtml('x', '<del data-by="7" data-in="&quot;&gt;&lt;script&gt;">el</del>')
    expect(html).not.toContain('<script')
    expect(html).toBe('<p data-id="x"><del class="tc" data-by="7">el</del></p>')
    expect(blockToHtml('x', '<del data-in="5" onclick="x()">el</del>')).toBe('<p data-id="x">&lt;del data-in=&quot;5&quot; onclick=&quot;x()&quot;&gt;el</p>')
  })
})

describe('the Word paragraph’s alignment and indents (LB-506)', () => {
  it('reads them as the browser works them out, in the one spelling blockStyle keeps', () => {
    expect(paraLook('justify', '48px', '-24px')).toBe('text-align:justify;margin-left:48px;text-indent:-24px')
    expect(paraLook('center', '0px', '0px')).toBe('text-align:center')
    expect(paraLook('start', '0px', '36px')).toBe('text-indent:36px')
    // left-aligned and not indented: nothing to draw or save
    expect(paraLook('start', '0px', '0px')).toBe('')
    expect(paraLook('left', '0px', '0px')).toBe('')
  })
  it('never hangs a first line out past the page’s own edge', () => {
    expect(paraLook('left', '0px', '-24px')).toBe('')
    expect(paraLook('left', '12px', '-24px')).toBe('margin-left:12px;text-indent:-12px')
    expect(blockStyle('text-indent: 18pt; color: red')).toBe('text-indent:24px')
    expect(blockStyle('text-indent: expression(1)')).toBe('')
  })
  it('puts the look on a paragraph or heading tag, and leaves any other block alone', () => {
    expect(withLook('<p data-id="a">Words</p>', 'text-align:center')).toBe('<p data-id="a" style="text-align:center">Words</p>')
    expect(withLook('<h2 data-id="h">Terms</h2>', 'text-align:center')).toBe('<h2 data-id="h" style="text-align:center">Terms</h2>')
    expect(withLook('<p data-id="a">Words</p>', undefined)).toBe('<p data-id="a">Words</p>')
    expect(withLook('<ol data-id="l"><li>x</li></ol>', 'margin-left:48px')).toBe('<ol data-id="l"><li>x</li></ol>')
    expect(withLook('<p data-id="a" style="text-align:right">x</p>', 'text-align:center')).toBe('<p data-id="a" style="text-align:right">x</p>')
  })
  it('reads an untouched paragraph back the same, so it is never saved for its look alone', () => {
    const look = 'text-align:justify;margin-left:48px;text-indent:-24px'
    const md = elementToMd(e('p', [t('The Recipient shall keep it secret.')], { style: 'text-align: justify; margin-left: 48px; text-indent: -24px;' }))
    expect(md).toBe(`<p style="${look}">The Recipient shall keep it secret.</p>`)
    // the base is read off the page as drawn, so the same paragraph is no change
    expect(planSave(3, [{ id: 'a', hash: 'h', md }], [{ id: 'a', md }]).body.ops).toEqual([])
    // once edited, it is saved with its look, and drawn with it again from its own markdown
    const edited = `<p style="${look}">The Recipient shall keep it strictly secret.</p>`
    expect(planSave(3, [{ id: 'a', hash: 'h', md }], [{ id: 'a', md: edited }]).body.ops).toHaveLength(1)
    expect(blockToHtml('a', edited)).toBe(`<p data-id="a" style="${look}">The Recipient shall keep it strictly secret.</p>`)
  })
  it('never saves a heading’s look: it stays a markdown heading', () => {
    expect(elementToMd(e('h2', [t('MUTUAL NDA')], { style: 'text-align: center; margin-left: 48px' }))).toBe('# MUTUAL NDA')
  })
})

// Modelled on the real "Zero Electric MNDA" (LB-506, QA reopened 2026-11-10): Word draws a
// clause's number itself, so neither the outline's words nor the file's line hold "1.", while
// the block's markdown does; the clause is a Word "Heading 1", but only its title is bold.
describe('the page keeps the file’s clause numbers, bold and alignment (LB-506, reopened)', () => {
  const words = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&nbsp;|\u00a0/g, ' ')
  const body = '“Confidential Information” means confidential or proprietary information disclosed.'
  const line = (text: string, runs = [{ text, size: 10 }], look?: string) => ({ text, runs, look })
  const draw = (md: string, kind: { type: string; text: string; level?: number }, lines: ReturnType<typeof line>[]) =>
    drawPage([{ id: 'b1', md }], new Map([['b1', kind]]), [{ lines }])

  it('draws a clause number the file numbers itself: 1., 1.1, (a), a), (iv)', () => {
    const cases: [string, string][] = [
      ['# 1. Confidential\u00a0Information.  ' + body, '1.'],
      ['## 1.1 Confidential Information. ' + body, '1.1'],
      ['(a) Confidential Information. ' + body, '(a)'],
      ['a) Confidential Information. ' + body, 'a)'],
      ['(iv) Confidential Information. ' + body, '(iv)'],
      ['1\\. Confidential Information. ' + body, '1.'],
    ]
    for (const [md, num] of cases) {
      const text = 'Confidential Information. ' + body
      const kind = md.startsWith('#') ? { type: 'heading', text, level: md.startsWith('##') ? 2 : 1 } : { type: 'paragraph', text }
      const html = draw(md, kind, [line(text)])
      expect(words(html).startsWith(`${num} Confidential Information.`), `${md} -> ${html}`).toBe(true)
    }
  })

  it('does not draw the number twice when the file’s own words hold it', () => {
    const text = '1. Confidential Information. ' + body
    const html = draw('1\\. Confidential Information. ' + body, { type: 'paragraph', text }, [line(text)])
    expect(words(html).startsWith('1. Confidential')).toBe(true)
    expect(words(html).match(/1\./g)?.length).toBe(1)
  })

  it('a heading clause drawn from the file is in the file’s look: only the title is bold', () => {
    const text = 'Confidential Information. ' + body
    const runs = [
      { text: 'Confidential Information.', bold: true, size: 10 },
      { text: ' ' + body, size: 10 },
    ]
    const html = draw('# 1. Confidential\u00a0Information.  ' + body, { type: 'heading', text, level: 1 }, [line(text, runs)])
    // still a heading for the outline and the save, but its look is the file’s, not the heading’s
    expect(html).toMatch(/^<h2 data-id="b1"[^>]* data-file-look[ >]/)
    // the number takes the look of the words it stands before, as Word draws it: bold here
    expect(html).toContain('<strong>1. Confidential Information.</strong>')
    expect(html).not.toContain(`<strong> ${body}`)
  })

  it('a sub-clause whose outline words keep its "(a)" still finds its file line, and is drawn from it', () => {
    const text = '(a) The receiving Party: (i) will not disclose the Confidential Information to any third Party.'
    const fileText = text.slice(4)
    const html = draw('## ' + text, { type: 'heading', text, level: 2 }, [line(fileText, [{ text: fileText, size: 10 }], 'text-align:justify')])
    expect(html).toBe(`<h3 data-id="b1" style="text-align:justify" data-file-look><span style="font-size:10pt">${text}</span></h3>`)
  })

  it('a title whose number the file writes out ("1.<tab>") is drawn from the file’s line, number once', () => {
    const runs = [{ text: '1.\t', bold: true, size: 10 }, { text: 'Confidential Information', bold: true, underline: true, size: 10 }]
    const html = draw('# 1.  Confidential Information', { type: 'heading', text: 'Confidential Information', level: 1 }, [line('1.\tConfidential Information', runs)])
    expect(html).toBe('<h2 data-id="b1" data-file-look><span style="font-size:10pt"><strong>1.\t</strong></span><span style="font-size:10pt"><strong><u>Confidential Information</u></strong></span></h2>')
  })

  it('an edited block, saved with sizes, still takes its line’s alignment and indent', () => {
    const md = '<span style="font-size:10pt">**Purpose.** Confidential Information typed here</span>'
    const text = 'Purpose. Confidential Information typed here'
    const html = draw(md, { type: 'paragraph', text }, [line('Purpose. Confidential Information of each Party', undefined, 'text-align:justify;margin-left:48px')])
    expect(html).toBe(
      '<p data-id="b1" style="text-align:justify;margin-left:48px"><span style="font-size:10pt"><strong>Purpose.</strong> Confidential Information typed here</span></p>',
    )
  })

  it('an edited heading saved with sizes is drawn in the file’s look too, and the next block still finds its line', () => {
    const md = '# <span style="font-size:10pt">1. **Purpose.** Confidential Information typed</span>'
    const next = 'Return of Confidential Information. All of it.'
    const html = drawPage(
      [
        { id: 'b1', md },
        { id: 'b2', md: '# 2. ' + next },
      ],
      new Map([
        ['b1', { type: 'heading', text: '1. Purpose. Confidential Information typed', level: 1 }],
        ['b2', { type: 'heading', text: next, level: 1 }],
      ]),
      [{ lines: [line('Purpose. Confidential Information of each Party', undefined, 'text-align:justify'), line(next, undefined, 'text-align:justify')] }],
    )
    expect(html).toMatch(/^<h2 data-id="b1" style="text-align:justify" data-file-look>/)
    expect(html).toMatch(/<h2 data-id="b2" style="text-align:justify" data-file-look><span style="font-size:10pt">2\. Return/)
  })

  it('a block with no line in the file is drawn as before, with no file look', () => {
    const html = draw('# 1. Something else entirely', { type: 'heading', text: 'Something else entirely', level: 1 }, [line('Unrelated words in the file here')])
    expect(html).toBe('<h2 data-id="b1">1. Something else entirely</h2>')
  })
})

// The drawn page read back as the editor reads it: a tiny tokenizer for the markup drawPage writes
// (well-formed tags, a few entities), into the MiniNode shape elementToMd takes.
const readBack = (html: string): MiniNode[] => {
  const decode = (x: string) => x.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  const root: { kids: MiniNode[] }[] = [{ kids: [] }]
  const open: { name: string; attrs: Record<string, string>; kids: MiniNode[] }[] = []
  for (const m of html.matchAll(/<(\/?)([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g)) {
    const top = open.length ? open[open.length - 1] : root[0]
    if (m[4] !== undefined) top.kids.push(t(decode(m[4])))
    else if (m[1]) {
      const done = open.pop()!
      const parent = open.length ? open[open.length - 1] : root[0]
      parent.kids.push(e(done.name, done.kids, done.attrs))
    } else {
      const attrs: Record<string, string> = {}
      for (const a of m[3].matchAll(/([\w-]+)(?:="([^"]*)")?/g)) attrs[a[1]] = decode(a[2] ?? '')
      if (/^(br|hr|img)$/i.test(m[2])) top.kids.push(e(m[2], [], attrs))
      else open.push({ name: m[2], attrs, kids: [] })
    }
  }
  return root[0].kids
}

describe('the page in the file’s look, after review (LB-506)', () => {
  const words = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&nbsp;| /g, ' ')
  const body = '“Confidential Information” means confidential or proprietary information disclosed.'
  const text = 'Confidential Information. ' + body
  const mixed = [
    { text: 'Confidential Information.', bold: true, size: 10 },
    { text: ' ' + body, size: 10 },
  ]

  it('a number with marks of its own is still drawn: **1.**, <u>1.</u>', () => {
    for (const md of ['# **1.** ' + text, '# <u>1.</u> ' + text]) {
      const html = drawPage([{ id: 'b1', md }], new Map([['b1', { type: 'heading', text, level: 1 }]]), [{ lines: [{ text, runs: mixed }] }])
      expect(words(html).startsWith('1. Confidential Information.'), `${md} -> ${html}`).toBe(true)
    }
  })

  it('a heading drawn from its markdown (it holds a tracked change) is in the file’s look too', () => {
    const md = '# 1. **Confidential Information.** <ins data-name="Priya Nair">Each</ins> ' + body
    const kt = 'Confidential Information. Each ' + body
    const html = drawPage([{ id: 'b1', md }], new Map([['b1', { type: 'heading', text: kt, level: 1 }]]), [{ lines: [{ text, runs: mixed }] }])
    expect(html).toMatch(/^<h2 data-id="b1"[^>]* data-file-look[ >]/)
    expect(html).toContain('<ins')
  })

  it('a real title, bold throughout in the file, keeps the heading’s bold when drawn from its markdown', () => {
    const title = 'MUTUAL NONDISCLOSURE AGREEMENT'
    const html = drawPage(
      [{ id: 'b1', md: '# <u>' + title + '</u>' }],
      new Map([['b1', { type: 'heading', text: title, level: 1 }]]),
      [{ lines: [{ text: title, runs: [{ text: title, bold: true, size: 12 }] }] }],
    )
    // in the file's size and spacing, but bold, as the file draws it (data-file-look="bold")
    expect(html).toMatch(/^<h2 data-id="b1"[^>]* data-file-look="bold"[ >]/)
  })

  it('a heading with a bare clause number, "1 Definitions", is numbered and in the file’s look', () => {
    const html = drawPage(
      [{ id: 'b1', md: '## 1 Definitions' }],
      new Map([['b1', { type: 'heading', text: '1 Definitions', level: 2 }]]),
      [{ lines: [{ text: 'Definitions', runs: [{ text: 'Definitions', bold: true, size: 11 }] }] }],
    )
    expect(words(html).startsWith('1 Definitions'), html).toBe(true)
    expect(html).toMatch(/ data-file-look/)
  })

  it('a heading whose outline words carry their tracked-change tags still finds its line (real Elite clause 7)', () => {
    const del = '<del data-name="HIYang" data-at="1753720500000" data-kind="person"> Jurisdiction</del>'
    const ins = '<ins data-name="HIYang" data-at="1753720500000" data-kind="person">Arbitration</ins>'
    const kt = `Governing Law &${del} ${ins}`
    const fileLine = '7.\tGoverning Law & Jurisdiction Arbitration'
    // the set-up: with its tags the outline reads unlike the line; its words alone read like it
    expect(likeness(fileLine, kt)).toBeLessThan(0.5)
    expect(likeness(fileLine, 'Governing Law & Jurisdiction Arbitration')).toBeGreaterThanOrEqual(0.5)
    const html = drawPage(
      [{ id: 'b1', md: `# 7. Governing Law &${del} ${ins}` }],
      new Map([['b1', { type: 'heading', text: kt, level: 1 }]]),
      [{ lines: [{ text: fileLine, runs: [{ text: fileLine, bold: true, size: 10 }], look: 'text-align:left;margin-left:24px' }] }],
    )
    expect(html).toMatch(/^<h2 data-id="b1" style="text-align:left;margin-left:24px"[^>]* data-file-look="bold"/)
    expect(html).toContain('<ins')
  })

  it('a heading with a tracked change, bold throughout in the file, is in the file’s look and bold', () => {
    const html = drawPage(
      [{ id: 'b1', md: '# 7. Governing Law <ins data-name="Priya Nair">&amp;</ins>' }],
      new Map([['b1', { type: 'heading', text: 'Governing Law &', level: 1 }]]),
      [{ lines: [{ text: '7. Governing Law', runs: [{ text: '7. Governing Law', bold: true, size: 10 }] }] }],
    )
    expect(html).toMatch(/ data-file-look="bold"/)
    expect(html).toContain('<ins')
  })

  it('a rewritten block does not take a later block’s line, so the next block keeps its own', () => {
    const own = 'Purpose. Each Party may use the information only for the stated purpose.'
    const later = 'Return of Confidential Information. All Confidential Information remains the property of the disclosing Party.'
    const rewritten = 'All Confidential Information remains with the Party that disclosed it, rewritten.'
    // the set-up this case needs: the rewrite reads more like the later line than its own, but not closely
    expect(likeness(later, rewritten)).toBeGreaterThanOrEqual(0.5)
    expect(likeness(later, rewritten)).toBeLessThan(0.8)
    expect(likeness(own, rewritten)).toBeLessThan(likeness(later, rewritten))
    const html = drawPage(
      [
        { id: 'b1', md: '<span style="font-size:10pt">' + rewritten + '</span>' },
        { id: 'b2', md: later },
      ],
      new Map([
        ['b1', { type: 'paragraph', text: rewritten }],
        ['b2', { type: 'paragraph', text: later }],
      ]),
      [{ lines: [{ text: own, runs: [{ text: own, size: 10 }], look: 'text-align:left' }, { text: later, runs: [{ text: later, size: 10 }], look: 'text-align:justify' }] }],
    )
    expect(html).toContain('<p data-id="b2" style="text-align:justify">')
    expect(html).not.toMatch(/<p data-id="b1" style="text-align:justify"/)
  })

  it('read back as the editor saves it: the number once, and no marker in the markdown', () => {
    const md = '# 1. Confidential Information.  ' + body
    const html = drawPage([{ id: 'b1', md }], new Map([['b1', { type: 'heading', text, level: 1 }]]), [{ lines: [{ text, runs: mixed }] }])
    const [el] = readBack(html)
    const saved = elementToMd(el)
    expect(saved.startsWith('# ')).toBe(true)
    expect(saved.match(/1\./g)?.length).toBe(1)
    expect(saved).not.toMatch(/file-look/)
    // a numbered paragraph never reads back as a markdown list: in a sized span the line starts
    // with the span; with no size the number is escaped, as typed words are
    const para = (runs: { text: string; size?: number }[]) =>
      elementToMd(readBack(drawPage([{ id: 'b2', md: '1\\. ' + text }], new Map([['b2', { type: 'paragraph', text }]]), [{ lines: [{ text, runs }] }]))[0])
    expect(para([{ text, size: 10 }])).toMatch(/^<span style="font-size:10pt">1\. Confidential/)
    expect(para([{ text }])).toMatch(/^1\\\. Confidential/)
  })
})

// LB-537 (QA 2026-11-10): the page draws the file's line spacing, space before and after, right
// indent, run colour, tab-aligned lines and tables — DRAW ONLY. None of it is ever saved: what the
// page reads back is exactly what it read back before these looks were drawn.
// Fixtures modelled on the real Zero MNDA, Elite NDA and MSA (docx-preview's computed styles).
describe('the page takes the file’s spacing, right indents, tables and tab-aligned lines (LB-537)', () => {
  const md = (html: string) => readBack(html).map(elementToMd)

  it('reads a paragraph’s line height, space before and after, and right indent as draw-only css', () => {
    // MSA body clause: 16px lines, 7.9px before, none after, 67px in from the right
    expect(paraSpace({ line: 'line-height:16px', marginTop: '7.93333px', marginBottom: '0px', marginRight: '67.0667px' })).toBe(
      'line-height:16px;margin-top:7.9px;margin-bottom:0px;margin-right:67.1px',
    )
    // Zero: 24px lines, 5.3px after, no right indent (none drawn)
    expect(paraSpace({ line: 'line-height:24px', marginTop: '0px', marginBottom: '5.33333px', marginRight: '0px' })).toBe('line-height:24px;margin-top:0px;margin-bottom:5.3px')
    // no line spacing in the file (`lineSpacing` gives none): the page's own
    expect(paraSpace({ marginTop: '0px', marginBottom: '0px', marginRight: '0px' })).toBe('margin-top:0px;margin-bottom:0px')
  })

  it('never saves those looks: blockStyle keeps only alignment and the left indents', () => {
    expect(blockStyle('text-align:justify;margin-left:48px;line-height:16px;margin-top:7.9px;margin-bottom:0px;margin-right:67.1px')).toBe('text-align:justify;margin-left:48px')
    expect(blockStyle('line-height:24px;margin-top:0px;margin-bottom:5.3px')).toBe('')
  })

  const msaText = 'The Supplier shall perform the Services in a professional manner.'
  const msaLine = {
    text: msaText,
    runs: [{ text: msaText, size: 8 }],
    look: 'text-align:justify;margin-left:48px',
    space: 'line-height:16px;margin-top:7.9px;margin-bottom:0px;margin-right:67.1px',
  }
  const one = (b: string, kind: { type: string; text: string; level?: number }, line: typeof msaLine | Omit<typeof msaLine, 'space'>) =>
    drawPage([{ id: 'b1', md: b }], new Map([['b1', kind]]), [{ lines: [line] }])

  it('draws the line’s spacing and right indent on a block drawn from the file’s runs', () => {
    const html = one(msaText, { type: 'paragraph', text: msaText }, msaLine)
    expect(html).toBe(
      `<p data-id="b1" style="text-align:justify;margin-left:48px;line-height:16px;margin-top:7.9px;margin-bottom:0px;margin-right:67.1px"><span style="font-size:8pt">${msaText}</span></p>`,
    )
  })

  it('draws them on a block drawn from its markdown, a block saved with sizes, and a block with its own look', () => {
    const marked = `The Supplier shall perform the <u>Services</u> in a professional manner.`
    expect(one(marked, { type: 'paragraph', text: msaText }, msaLine)).toContain('margin-right:67.1px')
    const sized = `<span style="font-size:8pt">${msaText}</span>`
    expect(one(sized, { type: 'paragraph', text: msaText }, msaLine)).toContain('line-height:16px')
    const own = `<p style="text-align:center">${msaText}</p>`
    // its own alignment is kept; the file's spacing is drawn with it
    expect(one(own, { type: 'paragraph', text: msaText }, msaLine)).toBe(
      `<p data-id="b1" style="text-align:center;line-height:16px;margin-top:7.9px;margin-bottom:0px;margin-right:67.1px"><span style="font-size:8pt">${msaText}</span></p>`,
    )
    // a heading clause in the file's look takes them too
    expect(one(`# ${msaText}`, { type: 'heading', text: msaText, level: 1 }, msaLine)).toMatch(/^<h2 data-id="b1" style="[^"]*line-height:16px[^"]*" data-file-look/)
  })

  it('reads back exactly as the page without them (round trip: draw → elementToMd)', () => {
    const { space: _drop, ...noSpace } = msaLine
    const cases: [string, { type: string; text: string; level?: number }][] = [
      [msaText, { type: 'paragraph', text: msaText }],
      [`The Supplier shall perform the <u>Services</u> in a professional manner.`, { type: 'paragraph', text: msaText }],
      [`<span style="font-size:8pt">${msaText}</span>`, { type: 'paragraph', text: msaText }],
      [`<p style="text-align:center">${msaText}</p>`, { type: 'paragraph', text: msaText }],
      [`# ${msaText}`, { type: 'heading', text: msaText, level: 1 }],
    ]
    for (const [b, kind] of cases) expect(md(one(b, kind, msaLine)), b).toEqual(md(one(b, kind, noSpace)))
  })

  it('a run’s own colour is drawn (Zero’s white placeholder), and never saved', () => {
    expect(runColor('rgb(255, 255, 255)')).toBe('#ffffff')
    expect(runColor('rgb(31, 78, 121)')).toBe('#1f4e79')
    // black is the file's usual ink: the page's own text colour stays
    expect(runColor('rgb(0, 0, 0)')).toBeUndefined()
    expect(runColor('')).toBeUndefined()
    const runs = [
      { text: 'By: ', size: 8.5 },
      { text: '[counterpartyName_1]', size: 8.5, color: '#ffffff' },
    ]
    const html = runsToHtml(runs)
    expect(html).toBe('<span style="font-size:8.5pt">By: <span class="rqp-ink" style="color:#ffffff">[counterpartyName_1]</span></span>')
    const text = 'By: [counterpartyName_1]'
    const drawn = drawPage([{ id: 'b1', md: text }], new Map([['b1', { type: 'paragraph', text }]]), [{ lines: [{ text, runs }] }])
    const plain = drawPage([{ id: 'b1', md: text }], new Map([['b1', { type: 'paragraph', text }]]), [{ lines: [{ text, runs: runs.map(({ color: _c, ...r }) => r) }] }])
    expect(drawn).toContain('color:#ffffff')
    expect(md(drawn)).toEqual(md(plain))
  })

  it('finds the wide gaps a tab or a row of spaces leaves in a line (Elite’s signature block)', () => {
    // "By  ____ … By____": two spaces, then spaces and a tab (docx-preview draws a tab as an em space)
    expect(bigGaps('By  ____' + ' '.repeat(15) + '\u2003' + 'By____')).toEqual([
      { start: 2, end: 4 },
      { start: 8, end: 24 },
    ])
    // one space is not a gap; spaces at the end are not either
    expect(bigGaps('Printed Name: ____ Printed Name:    ')).toEqual([])
    // a lone tab is
    expect(bigGaps('Inc.\u2003ChargePoint, Inc.')).toEqual([{ start: 4, end: 5 }])
    expect(bigGaps('Inc.\tChargePoint')).toEqual([{ start: 4, end: 5 }])
  })

  it('marks a tab-aligned line with where the file draws each gap’s next words, and reads back unchanged', () => {
    const fileText = 'Elite Semiconductor Microelectronics Technology Inc.          ChargePoint, Inc. '
    const line = { text: fileText, runs: [{ text: fileText, bold: true, size: 9 }], tabs: [{ x: 424, next: 'ChargePoint,' }] }
    const b = '**Elite Semiconductor Microelectronics Technology Inc**.      <ins data-name="Kirsten Sachs" data-at="1753262820000" data-kind="person">        **ChargePoint, Inc.**</ins>'
    const kind = { type: 'paragraph', text: 'Elite Semiconductor Microelectronics Technology Inc.              ChargePoint, Inc.' }
    const html = drawPage([{ id: 'b1', md: b }], new Map([['b1', kind]]), [{ lines: [line] }])
    // review round 2: a spacer the caret cannot enter, holding the gap's last spaces
    expect(html).toContain('<span class="rqp-gap" contenteditable="false" data-x="424">        </span><strong>ChargePoint')
    const { tabs: _t, ...noTabs } = line
    expect(md(html)).toEqual(md(drawPage([{ id: 'b1', md: b }], new Map([['b1', kind]]), [{ lines: [noTabs] }])))
    // the repeated spaces are words of the block: kept as they are, never squeezed in the save
    expect(md(html)[0]).toContain('**.      <ins')
  })

  it('pairs a block’s gaps with the file’s by the words after them (Elite: the live doc has a gap the file does not)', () => {
    const tabs = [{ x: 513, next: 'Printed' }]
    // "Printed Name: ____ (40 spaces) ____ (42 spaces) Printed Name:": only the second is the file's
    expect(pairTabs(['______________', 'Printed'], tabs)).toEqual([-1, 0])
    expect(pairTabs(['____', 'By____'], [{ x: 57, next: '____' }, { x: -1, next: 'By____' }])).toEqual([0, 1])
    expect(pairTabs(['Other'], tabs)).toEqual([-1])
    expect(nextWord('By  ____ x', 4)).toBe('____')
  })

  it('a signature line whose outline lost its underscores still takes its line’s spacing and tab places, not its alignment', () => {
    // the real Elite outline: the service drops the line's underscores, so its words are unlike the line
    const fileText = 'Printed Name: ________________________' + ' '.repeat(17) + '\u2003\u2003Printed Name: ____________________________'
    const b = 'Printed Name: <ins data-name="Kirsten Sachs" data-at="1753263360000" data-kind="person">\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_</ins>' + ' '.repeat(17) + 'Printed Name: \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_'
    const kind = { type: 'paragraph', text: 'Printed Name: <ins data-name="Kirsten Sachs">\\\\\\\\\\</ins> ' }
    const line = { text: fileText, runs: [{ text: fileText, size: 9 }], look: 'text-align:justify', space: 'line-height:14.4px;margin-top:0px;margin-bottom:0.2px', tabs: [{ x: 513, next: 'Printed' }] }
    const html = drawPage([{ id: 'b1', md: b }], new Map([['b1', kind]]), [{ lines: [line] }])
    // (review round 3: and the line's size, drawn only)
    expect(html).toMatch(/^<p data-id="b1" style="line-height:14.4px;margin-top:0px;margin-bottom:0.2px;font-size:9pt">Printed Name: <ins[^>]*>_+<\/ins><span class="rqp-gap" contenteditable="false" data-x="513"> {17}<\/span>Printed Name/)
    expect(html).not.toContain('text-align')
    // drawn from its markdown as before, so it reads back as main reads it
    expect(md(html)).toEqual(md(drawPage([{ id: 'b1', md: b }], new Map([['b1', kind]]), [{ lines: [{ text: fileText, runs: line.runs }] }])))
  })

  it('keeps a line’s repeated spaces on the page: paragraphs, headings and list items are drawn pre-wrap', () => {
    const css = readFileSync(resolve(__dirname, '../clavia/clavia.css'), 'utf8')
    expect(css).toMatch(/\.rqp-live :is\(p, h1, h2, h3, h4, h5, h6, li, blockquote\) \{[^}]*white-space: pre-wrap/)
  })

  // MSA's fee table: 3 rows, 1px black borders, centred header, 8pt runs; the page drew light grey
  // borders, every cell left-aligned, the header bold on grey
  const tableMd = '| Service | Fee |\n| --- | --- |\n| Hosting | $1,000 |\n| Support | $500 |'
  const fileTable = {
    width: 697,
    rows: [
      [cellLook({ textAlign: 'center', size: 8, bold: false, borders: ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] }), cellLook({ textAlign: 'center', size: 8, bold: false, borders: ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] })],
      [cellLook({ textAlign: 'start', size: 8, bold: false, borders: ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] }), cellLook({ textAlign: 'right', size: 8, bold: false, borders: ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] })],
      [cellLook({ textAlign: 'start', size: 8, bold: true, borders: ['0px none rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] }), cellLook({ textAlign: 'right', size: 8, bold: false, borders: ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)'] })],
    ],
  }

  it('reads a table cell’s look: alignment, size, weight and each border', () => {
    expect(fileTable.rows[0][0]).toBe(
      'text-align:center;font-size:8pt;font-weight:400;background:transparent;border-top:1px solid rgb(0, 0, 0);border-right:1px solid rgb(0, 0, 0);border-bottom:1px solid rgb(0, 0, 0);border-left:1px solid rgb(0, 0, 0)',
    )
    expect(fileTable.rows[2][0]).toContain('font-weight:700')
    expect(fileTable.rows[2][0]).toContain('border-top:0')
    expect(fileTable.rows[1][0]).toContain('text-align:left')
  })

  it('draws a table in the file’s look — its width, borders, cell alignment and sizes, the header not forced bold', () => {
    const html = drawPage([{ id: 't1', md: tableMd }], new Map(), [], [fileTable])
    expect(html).toContain('<table style="width:697px;max-width:100%">')
    expect(html).toContain(`<th style="${fileTable.rows[0][0]}">Service</th>`)
    expect(html).toContain(`<td style="${fileTable.rows[1][1]}">$1,000</td>`)
    // still shown and not edited: it reads back as stored
    expect(md(html)).toEqual([tableMd])
    expect(md(html)).toEqual(md(drawPage([{ id: 't1', md: tableMd }], new Map(), [])))
  })

  it('draws a table’s words in their own ink (Zero’s white placeholder in the signature table), never saved', () => {
    const t = { width: 730, rows: fileTable.rows, inks: [{ r: 2, c: 1, start: 0, text: '$500', color: '#ffffff' }] }
    const html = drawPage([{ id: 't1', md: tableMd }], new Map(), [], [t])
    expect(html).toContain('<span class="rqp-ink" style="color:#ffffff">$500</span>')
    expect(md(html)).toEqual([tableMd])
  })

  it('leaves a table as the page draws it when the file’s table has other rows or columns', () => {
    const html = drawPage([{ id: 't1', md: tableMd }], new Map(), [], [{ width: 500, rows: [[fileTable.rows[0][0]]] }])
    expect(html).toBe(drawPage([{ id: 't1', md: tableMd }], new Map(), []))
  })
})

// LB-537 review round 2 (independent reviewer + tester, 2026-11-10). Each case below failed on the
// first cut of the PR. Fixtures are the real Zero, Elite and MSA files as docx-preview draws them.
describe('the file’s look, review round 2 (LB-537)', () => {
  const md = (html: string) => readBack(html).map(elementToMd)
  /** the line pitch a run of `fs` px gets in a block styled `css`: the block's own line (its strut) or the run's, the taller */
  const pitch = (css: string, fs: number) => {
    const strut = parseFloat(/(?:^|;)line-height:([\d.]+)px/.exec(css)?.[1] ?? '0')
    const inner = /--lh:([\d.]+)(px)?/.exec(css)
    const run = inner ? (inner[2] ? parseFloat(inner[1]) : parseFloat(inner[1]) * fs) : 0
    return Math.round(Math.max(strut, run) * 10) / 10
  }

  it('#1 line height: a Word "auto" spacing is a multiplier of each run’s own size, as the file draws it', () => {
    // Elite body: paragraph 10pt (13.33px) at 1.57 → 20.93px; its runs are 12pt (16px) → 25.12px lines
    const eliteBody = lineSpacing({ lineHeight: '20.9333px', fontSize: '13.3333px' }, [{ lineHeight: '25.12px', fontSize: '16px' }])
    expect(eliteBody).toBe('line-height:20.9px;--lh:1.57')
    expect(pitch(eliteBody, 16)).toBe(25.1)
    // Elite title: 1.08 → 17.3px on 16px runs (the first cut drew 14.4px: lines overlapped)
    const eliteTitle = lineSpacing({ lineHeight: '14.4px', fontSize: '13.3333px' }, [{ lineHeight: '17.28px', fontSize: '16px' }])
    expect(pitch(eliteTitle, 16)).toBe(17.3)
    // Zero: 1.5 on a 16px paragraph, 8.5pt runs: the paragraph's own line sets the pitch, 24px
    const zero = lineSpacing({ lineHeight: '24px', fontSize: '16px' }, [{ lineHeight: '17px', fontSize: '11.3333px' }])
    expect(zero).toBe('line-height:24px;--lh:1.5')
    expect(pitch(zero, 11.3333)).toBe(24)
    // MSA: single (1.0), 9pt runs: 16px
    expect(pitch(lineSpacing({ lineHeight: '16px', fontSize: '16px' }, [{ lineHeight: '12px', fontSize: '12px' }]), 12)).toBe(16)
    // "exact" (and "at least"): a length every run takes as it is
    expect(lineSpacing({ lineHeight: '18px', fontSize: '16px' }, [{ lineHeight: '18px', fontSize: '12px' }])).toBe('line-height:18px;--lh:18px')
    // no spacing in the file: the page's own
    expect(lineSpacing({ lineHeight: 'normal', fontSize: '16px' }, [])).toBe('')
    // never saved
    expect(blockStyle('line-height:20.9px;--lh:1.57;margin-top:0px')).toBe('')
  })

  it('#1 the multiplier reaches every run in the block (the page’s css)', () => {
    const css = readFileSync(resolve(__dirname, '../clavia/clavia.css'), 'utf8')
    expect(css).toMatch(/\.rqp-live \[style\*="--lh"\] \* \{ line-height: var\(--lh\); \}/)
  })

  it('#2 a gap is a tab place only where the file’s line has a real tab (docx-preview’s em space)', () => {
    // Elite "tangible form).  Non-tangible": two spaces, no tab — not a place, no hole
    expect(tabGapsOf('in tangible form).  Non-tangible Confidential')).toEqual([])
    expect(tabGapsOf('ALL  CAPS  WORDS')).toEqual([])
    // Elite "By" line: "By␣␣____" is two spaces (no tab); the 14 spaces + tab before the second By is
    expect(tabGapsOf('By  ____' + ' '.repeat(14) + ' ' + 'By____')).toEqual([{ start: 8, end: 23 }])
    // a tab inside a row of spaces makes the whole row one place
    expect(tabGapsOf('Inc.           ChargePoint, Inc.')).toEqual([{ start: 4, end: 15 }])
  })

  it('#2 a paragraph with double spaces and no tab gets no gap drawn', () => {
    const text = 'in tangible form).  Non-tangible Confidential Information shall be identified.'
    const html = drawPage([{ id: 'b1', md: text }], new Map([['b1', { type: 'paragraph', text }]]), [{ lines: [{ text, runs: [{ text, size: 12 }], tabs: [] }] }])
    expect(html).not.toContain('rqp-gap')
  })

  // the real Elite signature block: the live doc's markdown, and the file's lines (tabs as em spaces)
  const title = '**Elite Semiconductor Microelectronics Technology Inc**.      <ins data-name="Kirsten Sachs" data-at="1753262820000" data-kind="person">        **ChargePoint, Inc.**</ins>'
  const titleKind = { type: 'paragraph', text: 'Elite Semiconductor Microelectronics Technology Inc.              ChargePoint, Inc.' }
  const titleFile = 'Elite Semiconductor Microelectronics Technology Inc.           ChargePoint, Inc.'
  const printed = 'Printed Name: <ins data-name="Kirsten Sachs" data-at="1753263360000" data-kind="person">\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_</ins>' + ' '.repeat(40) + 'Printed Name: \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_'
  const printedFile = 'Printed Name: ________________________  ' + ' '.repeat(15) + 'Printed Name: ____________________________'
  const sig = (b: string, k: { type: string; text: string }, file: string, x: number, next: string) =>
    drawPage([{ id: 'b1', md: b }], new Map([['b1', k]]), [{ lines: [{ text: file, runs: [{ text: file, size: 9 }], tabs: [{ x, next }] }] }])
  const plainOf = (b: string, k: { type: string; text: string }, file: string) => drawPage([{ id: 'b1', md: b }], new Map([['b1', k]]), [{ lines: [{ text: file, runs: [{ text: file, size: 9 }] }] }])

  it('#3 a gap is drawn as a spacer the caret cannot enter, holding the block’s own spaces', () => {
    const html = sig(title, titleKind, titleFile, 424, 'ChargePoint,')
    // only the last piece of the gap (the 8 spaces in the tracked insertion) is the spacer
    expect(html).toMatch(/<span class="rqp-gap" contenteditable="false" data-x="424"> {8}<\/span><strong>ChargePoint/)
    for (const g of html.matchAll(/<span class="rqp-gap"[^>]*>([^<]*)<\/span>/g)) expect(g[1]).toMatch(/^ +$/)
    // round trip: identical to the page with no gaps drawn
    expect(md(html)).toEqual(md(plainOf(title, titleKind, titleFile)))
    const p = sig(printed, { type: 'paragraph', text: 'Printed Name: <ins data-name="Kirsten Sachs">\\\\\\\\\\</ins> ' }, printedFile, 513, 'Printed')
    expect(p).toMatch(/<span class="rqp-gap" contenteditable="false" data-x="513"> {40}<\/span>Printed Name/)
    expect(md(p)).toEqual(md(plainOf(printed, { type: 'paragraph', text: 'Printed Name: <ins data-name="Kirsten Sachs">\\\\\\\\\\</ins> ' }, printedFile)))
  })

  it('#3 typing next to a gap goes into the words beside it and saves as typed', () => {
    const k = { type: 'paragraph', text: 'Printed Name: <ins data-name="Kirsten Sachs">\\\\\\\\\\</ins> ' }
    const html = sig(printed, k, printedFile, 513, 'Printed')
    // the caret can only be in the text either side of the spacer: 10 characters typed into the first "Printed"
    const typed = html.replace('>Printed Name: ', '>PrinXXXXXXXXXXted Name: ')
    expect(md(typed)[0]).toBe(printed.replace('Printed Name: ', 'PrinXXXXXXXXXXted Name: '))
    // and straight after the spacer, before the second "Printed"
    const after = html.replace('</span>Printed Name', '</span>YYPrinted Name')
    expect(md(after)[0]).toBe(printed.replace(' '.repeat(40) + 'Printed', ' '.repeat(40) + 'YYPrinted'))
  })

  it('#3 a gap the file wraps at (x = -1), or one the file does not have, is left as the block’s spaces', () => {
    const html = sig(title, titleKind, titleFile, -1, 'ChargePoint,')
    expect(html).not.toContain('rqp-gap')
    const other = sig(title, titleKind, titleFile, 424, 'Somewhere')
    expect(other).not.toContain('rqp-gap')
  })

  it('#2/#5 in a tab line, a row of spaces the file does not have is one space wide; a tab split by a tracked change is one gap', () => {
    // the real Elite "Printed Name" line: the live doc has 40 spaces between two underscore runs the
    // file has side by side, then the tab (as spaces) before the second "Printed Name:"
    const b = 'Printed Name: <ins data-name="K" data-at="1" data-kind="person">\\_\\_\\_</ins>' + ' '.repeat(40) + '<ins data-name="K" data-at="2" data-kind="person">\\_\\_\\_\\_</ins>' + ' '.repeat(12) + 'Printed Name: \\_\\_'
    const file = 'Printed Name: _______\u2003\u2003' + ' '.repeat(15) + 'Printed Name: __'
    const k = { type: 'paragraph', text: 'Printed Name: x' }
    const html = sig(b, k, file, 513, 'Printed')
    expect(html).toContain('</ins><span class="rqp-gap" contenteditable="false" style="width:0.28em">' + ' '.repeat(40) + '</span><ins')
    expect(html).toContain('</ins><span class="rqp-gap" contenteditable="false" data-x="513">' + ' '.repeat(12) + '</span>Printed Name')
    // "By␣␣____": the file has those two spaces too, so they stay as they are
    const by = sig('By  \\_\\_\\_' + ' '.repeat(18) + 'By\\_\\_', k, 'By  ___' + ' '.repeat(14) + '\u2003By__', 431, 'By__')
    expect(by).toMatch(/^<p data-id="b1" style="font-size:9pt">By {2}___<span class="rqp-gap" contenteditable="false" data-x="431"> {18}<\/span>By__<\/p>$/)
    // the title: 6 plain spaces then 8 in the tracked insertion are one tab; the first stretch is drawn 0 wide
    const t = sig(title, titleKind, titleFile, 424, 'ChargePoint,')
    expect(t).toContain('</strong><span class="rqp-gap" contenteditable="false" style="width:0px">.      </span>'.replace('</strong><span', '</strong>.<span').replace('>.      <', '>      <'))
    for (const x of [html, by, t]) expect(md(x)).toEqual(md(x.replace(/<span class="rqp-gap"[^>]*>([^<]*)<\/span>/g, '$1')))
  })

  it('#5 a gap shrinks so the words after it stay on its line, down to one space', () => {
    // fits: the file's place
    expect(gapWidth({ want: 300, room: 420, space: 4 })).toBe(300)
    // the words after it would not fit at the file's place: as wide as leaves them room
    expect(gapWidth({ want: 300, room: 120, space: 4 })).toBe(120)
    // the words before already reach past the file's place, or there is no room: one space
    expect(gapWidth({ want: -40, room: 420, space: 4 })).toBe(4)
    expect(gapWidth({ want: 300, room: -10, space: 4 })).toBe(4)
    // "Printed Name:" does not fit after even one space: the gap takes the rest of the line, so the
    // label starts the next line whole, never "Printed / Name:" (the tester's 560px case)
    expect(gapWidth({ want: 300, room: -40, space: 4, line: 60 })).toBe(59)
  })

  it('#5b a spacer drawn 0 wide (hidden blanks) is stepped past by a key; a tab place is not (final check)', () => {
    // Elite's "entered into on" + 34 spaces: one drawn, 33 kept in a 0-wide spacer
    const out = withBlanks(`<p>entered into on${' '.repeat(34)}(the "Effective Date")</p>`)
    const m = /<span class="rqp-gap"([^>]*)>([^<]*)<\/span>/.exec(out)!
    expect(m[2].length).toBe(33)
    const attr = (n: string) => new RegExp(`${n}="([^"]*)"`).exec(m[1])?.[1]
    const width = /width:([^;"]*)/.exec(attr('style') ?? '')?.[1] ?? ''
    // no visible space: Delete, Backspace and the arrows go to its far side and act on the next visible character
    expect(hiddenBlank({ x: attr('data-x'), width })).toBe(true)
    // a tab place (data-x) shows its width: its spaces are taken one key at a time, as before
    expect(hiddenBlank({ x: '312', width: '0px' })).toBe(false)
    expect(hiddenBlank({ x: '312', width: '96px' })).toBe(false)
    // drawn wider than nothing (not one of withBlanks' hidden rows): a key acts on it as before
    expect(hiddenBlank({ width: '4px' })).toBe(false)
    expect(hiddenBlank({ width: '' })).toBe(false)
  })

  it('#6 a run’s own ink is drawn in a span the editor knows (dropped once the block is edited), never saved', () => {
    const runs = [
      { text: 'By: ', size: 8.5 },
      { text: '[counterpartyName_1]', size: 8.5, color: '#ffffff' },
    ]
    expect(runsToHtml(runs)).toBe('<span style="font-size:8.5pt">By: <span class="rqp-ink" style="color:#ffffff">[counterpartyName_1]</span></span>')
    expect(md(`<p data-id="b1">${runsToHtml(runs)}</p>`)).toEqual(md(`<p data-id="b1">${runsToHtml(runs.map(({ color: _c, ...r }) => r))}</p>`))
  })

  it('#7 a table’s ink is kept per cell and drawn on that run only, never inside a longer word', () => {
    const tmd = '| Item | Fee |\n| --- | --- |\n| Hosting | $500 |\n| Support | $5000 |\n| Other | $500 |'
    const look = cellLook({ textAlign: 'left', bold: false, borders: ['0', '0', '0', '0'] })
    const rows = [0, 1, 2, 3].map(() => [look, look])
    // only row 3's "$500" is white in the file
    const html = drawPage([{ id: 't1', md: tmd }], new Map(), [], [{ rows, inks: [{ r: 3, c: 1, start: 0, text: '$500', color: '#ffffff' }] }])
    const cells = [...html.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1])
    expect(cells).toEqual(['Hosting', '$500', 'Support', '$5000', 'Other', '<span class="rqp-ink" style="color:#ffffff">$500</span>'])
    expect(md(html)).toEqual([tmd])
    // where the cell's words moved, a whole run with the same words is inked, never part of a word
    const moved = drawPage([{ id: 't1', md: tmd }], new Map(), [], [{ rows, inks: [{ r: 2, c: 1, start: 3, text: '$500', color: '#ffffff' }] }])
    expect([...moved.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1])[3]).toBe('$5000')
    // the run's place in the cell's words, spaces folded as the page folds them
    expect(normInk('  N/A  pending', 2, 5)).toEqual({ start: 0, text: 'N/A' })
    expect(normInk('Fee:   $500', 7, 11)).toEqual({ start: 5, text: '$500' })
  })

  it('#8 a signature line borrows a file line once, in order: the second "By:" takes the second line', () => {
    // the outline lost the underscores, so neither block matches its line by the outline's words
    const by = 'By: \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_'
    const blocks = [
      { id: 'b1', md: by },
      { id: 'b2', md: by },
    ]
    const kinds = new Map([
      ['b1', { type: 'paragraph', text: 'By: <ins>x</ins>' }],
      ['b2', { type: 'paragraph', text: 'By: <ins>x</ins>' }],
    ])
    const file = 'By: __________________'
    const html = drawPage(blocks, kinds, [{ lines: [{ text: file, runs: [], space: 'margin-top:1px;margin-bottom:0px' }] }, { lines: [{ text: file, runs: [], space: 'margin-top:2px;margin-bottom:0px' }] }])
    expect(html).toContain('<p data-id="b1" style="margin-top:1px;margin-bottom:0px">')
    expect(html).toContain('<p data-id="b2" style="margin-top:2px;margin-bottom:0px">')
  })

  it('#9 tables are matched to the file’s tables in order, never to a later one of the same shape', () => {
    const t2 = '| A | B |\n| --- | --- |\n| 1 | 2 |'
    const look = cellLook({ textAlign: 'center', bold: false, borders: ['0', '0', '0', '0'] })
    const f1 = { width: 300, rows: [[look], [look], [look]] }
    const f2 = { width: 400, rows: [[look, look], [look, look]] }
    const f3 = { width: 500, rows: [[look, look], [look, look]] }
    const html = drawPage([{ id: 't1', md: t2 }, { id: 't2', md: t2 }], new Map(), [], [f1, f2, f3])
    const widths = [...html.matchAll(/<table( style="[^"]*")?>/g)].map((m) => m[1] ?? '')
    // the first live table is the file's first (another shape: drawn as the page draws it); the second is the second
    expect(widths).toEqual(['', ' style="width:400px;max-width:100%"'])
  })

  it('#10 a long word (a row of underscores, struck or not) breaks at the page’s edge rather than running past it', () => {
    const css = readFileSync(resolve(__dirname, '../clavia/clavia.css'), 'utf8')
    expect(css).toMatch(/\.rqp-live :is\(p, h1, h2, h3, h4, h5, h6, li, blockquote\) \{[^}]*overflow-wrap: anywhere/)
    // a struck row of spaces (Elite's "(Company Name)" deletion) folds, so it never hangs past the edge struck through
    expect(css).toContain('.rqp-live :is(del, s) { white-space: normal; }')
  })
})

// LB-537 review round 3 (independent reviewer + tester, 2026-11-10). Each case below failed before
// its fix, but the one marked "lock", which holds a behaviour the PR already has. The caret, the
// spacer and the keys are checked in a real browser (the harness: no DOM runs under vitest here).
describe('the file’s look, review round 3 (LB-537)', () => {
  const md = (html: string) => readBack(html).map(elementToMd)

  it('#1 a line break typed as a "\\n" (Chrome’s Shift+Enter in pre-wrap) is saved as a line break, never as a space', () => {
    const p = e('p', [t('No modification,\nW alteration')], { 'data-id': 'b1' })
    expect(elementToMd(p)).toBe('No modification,<br>W alteration')
    expect(blockToHtml('b1', elementToMd(p))).toContain('modification,<br>W')
    // two of them at the block's end (Chrome adds one to show the empty line) are dropped as before
    expect(inlineToMd(e('p', [t('end\n\n')]))).toBe('end')
  })

  it('#2 the room above a paragraph Word changed too beats the file’s own spacing drawn on it', () => {
    const css = clashRoomCss(['b1'], (s) => s)
    expect(css).toContain('.rqp-live > [data-id="b1"] { margin-top: 44px !important;')
  })

  it('#5 lock: repeated spaces typed or kept in an edited block are read back as they are', () => {
    expect(md('<p data-id="b1">By  ____   Name:    x</p>')).toEqual(['By  \\_\\_\\_\\_   Name:    x'])
  })

  // the real Elite opening paragraph: the live doc keeps 34 spaces where the file has one
  // underlined blank (" " + 16 underlined spaces + " "), and 56 where the file has none
  const open = '**THIS AGREEMENT** is made and entered into on' + ' '.repeat(34) + '(“Effective Date”), and ChargePoint' + ' '.repeat(56) + ', a corporation'
  const openText = 'THIS AGREEMENT is made and entered into on' + ' '.repeat(34) + '(“Effective Date”), and ChargePoint' + ' '.repeat(56) + ', a corporation'
  const fileRuns = [
    { text: 'THIS AGREEMENT', bold: true, size: 12 },
    { text: ' is made and entered into on ', size: 12 },
    { text: ' '.repeat(16), underline: true, size: 12 },
    { text: ' (“Effective Date”), and ChargePoint, a corporation', size: 12 },
  ]
  const fileText = fileRuns.map((r) => r.text).join('')
  const kinds = new Map([['b1', { type: 'paragraph', text: openText }]])
  const blocks = [{ id: 'b1', md: '<del data-name="X">x</del> ' + open }]

  it('A a long row of spaces is drawn as wide as the file draws it, underlined where the file underlines it; the rest folds', () => {
    const html = drawPage(blocks, kinds, [{ lines: [{ text: fileText, runs: fileRuns }] }])
    // 34 kept: 16 folded away (a spacer 0 wide the caret cannot enter), 18 drawn, the file's 16 underlined among them
    expect(html).toMatch(/on<span class="rqp-gap" contenteditable="false" style="width:0px"> {16}<\/span> <span class="rqp-ink" style="text-decoration:underline"> {16}<\/span> \(“Effective/)
    // where the file has none, one space is drawn (as the page drew it before pre-wrap)
    expect(html).toMatch(/ChargePoint<span class="rqp-gap" contenteditable="false" style="width:0px"> {55}<\/span> , a corporation/)
    // drawn only: read back exactly as the same page with no long rows folded
    expect(md(html)).toEqual(md(html.replace(/<span class="rqp-(gap|ink)"[^>]*>([^<]*)<\/span>/g, '$2')))
    expect(md(html)[0]).toContain('on' + ' '.repeat(34) + '(“Effective')
  })

  it('A with no file line, a long row of spaces folds to one, as the page drew it before; two spaces stay two', () => {
    const html = drawPage([{ id: 'b1', md: 'a' + ' '.repeat(10) + 'b  c' }], new Map(), [])
    expect(html).toBe('<p data-id="b1">a<span class="rqp-gap" contenteditable="false" style="width:0px">' + ' '.repeat(9) + '</span> b  c</p>')
    expect(md(html)).toEqual(['a' + ' '.repeat(10) + 'b  c'])
  })

  it('B a signature line matched by its own words takes the file line’s size too, drawn only', () => {
    const by = 'By: \\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_\\_'
    const file = 'By: __________________'
    const html = drawPage([{ id: 'b1', md: by }], new Map([['b1', { type: 'paragraph', text: 'By: <ins>x</ins>' }]]), [
      { lines: [{ text: file, runs: [{ text: file, size: 12 }], space: 'margin-top:1px;margin-bottom:0px' }] },
    ])
    expect(html).toContain('<p data-id="b1" style="margin-top:1px;margin-bottom:0px;font-size:12pt">')
    expect(blockStyle('margin-top:1px;margin-bottom:0px;font-size:12pt')).toBe('')
  })
})

// LB-541 (Apoorva Ankit): after Apply as tracked change, the clause lost the file's size and
// indent and was drawn in the editor's own look, because its words (struck and added together)
// no longer looked like its line in the file.
describe('an applied tracked change keeps the look of the line it came from (LB-541)', () => {
  const was = 'No Inducement or Commitment. Each Party will determine in its sole discretion the information to be disclosed to the other Party. Neither the disclosure nor access to Confidential Information constitutes an inducement to enter into any agreement.'
  const tc = 'data-by="1" data-name="Ana" data-at="1"'
  const added = 'No Joint Venture or Obligation to Transact. This Agreement does not create a joint venture, partnership, or any other form of business association between the Parties, and nothing in it shall be construed to impose any obligation on either Party to purchase, sell, license or transfer any technology, product, or service. Nothing in this Agreement shall restrict either Party’s right to independently develop, market, or commercialise products, services, or business models that may be competitive with those of the other Party, provided that such activities do not involve the use or disclosure of the other Party’s Confidential Information.'
  const md = `No Inducement or Commitment. Each Party will determine in its sole discretion the information to be disclosed to the other Party. <del ${tc}>Neither the disclosure nor access to Confidential Information constitutes an inducement to enter into any agreement.</del><ins ${tc}>${added}</ins>`
  const line = { text: was, runs: [{ text: was, size: 10 }], look: 'margin-left:48px' }

  it('is drawn in the file’s size and indent, not the editor’s own', () => {
    const html = drawPage([{ id: 'b1', md }], new Map([['b1', { type: 'paragraph', text: md }]]), [{ lines: [line] }])
    expect(html).toContain('margin-left:48px')
    expect(html).toContain('font-size:10pt')
    expect(html).toContain('No Joint Venture or Obligation to Transact.')
  })

  it('keeps the clause title bold, as the file sets it, number and all', () => {
    const title = 'No Inducement or Commitment'
    const rest = '.  Each Party will determine in its sole discretion the information to be disclosed to the other Party.'
    const text = title + rest
    const runs = [{ text: title, bold: true, size: 8.5 }, { text: rest, size: 8.5 }]
    const applied = `# 7\\. ${title}${rest} <ins ${tc}>${added}</ins>`
    const html = drawPage([{ id: 'b1', md: applied }], new Map([['b1', { type: 'heading', text: `7. ${text} <ins ${tc}>${added}</ins>`, level: 1 }]]), [{ lines: [{ text, runs }] }])
    expect(html).toContain(`<strong>7. ${title}</strong>`)
    expect(html).toContain('font-size:8.5pt')
  })

  it('is drawn in the file’s look when it comes back to the page on its own, as a sync draws it', () => {
    const title = 'No Inducement or Commitment'
    const rest = '.  Each Party will determine in its sole discretion the information to be disclosed to the other Party.'
    const other = { text: 'Term and Termination. This Agreement will be effective from the Effective Date.', runs: [{ text: 'Term and Termination. This Agreement will be effective from the Effective Date.', size: 8.5 }] }
    const mine = { text: title + rest, runs: [{ text: title, bold: true, size: 8.5 }, { text: rest, size: 8.5 }], look: 'margin-left:48px' }
    const html = drawBlock('b7', `# 7\\. ${title}${rest} <ins ${tc}>${added}</ins>`, [{ lines: [other, other, mine, other] }])
    expect(html).toMatch(/^<h2 data-id="b7" style="margin-left:48px" data-file-look/)
    expect(html).toContain(`<strong>7. ${title}</strong>`)
    expect(html).toContain('<ins')
  })

  it('without the file’s lines, is drawn from its markdown, as before', () => {
    expect(drawBlock('b1', 'Plain words.', [])).toBe(blockToHtml('b1', 'Plain words.'))
  })
})

// Modelled on a Word file whose list is two Symbol-font bullets (2026-11-11): the upload stores the
// list as a `list` block, `- item` per line; Word draws a bullet before each, the page drew none.
describe('a Word list keeps its bullets and numbers on the page (2026-11-11)', () => {
  const css = readFileSync(resolve(__dirname, '../clavia/clavia.css'), 'utf8')
  const bulletMd = '- alexexpha **\\_bexeta\\_** \\_gamma\\_ delta\n- second bullet'

  it('the page draws a list’s markers: Tailwind’s reset takes them away from every ul and ol', () => {
    // preflight sets `list-style: none` on ul and ol: the page must set them back for the doc's lists
    expect(css).toMatch(/\.rqp-live ul[^{]*\{[^}]*list-style-type:\s*disc/)
    expect(css).toMatch(/\.rqp-live ol[^{]*\{[^}]*list-style-type:\s*decimal/)
    expect(css).toMatch(/\.rqp-live :is\(ul, ol\) ul[^{]*\{[^}]*list-style-type:\s*circle/)
    expect(css).toMatch(/\.rqp-live :is\(ul, ol\) :is\(ul, ol\) ul[^{]*\{[^}]*list-style-type:\s*square/)
    // a saved snapshot is drawn in .rqp-live too (SnapshotView): no rule for a class nothing uses
    expect(css).not.toMatch(/\.rqp-html :is\(ul, ol\)|\.rqp-html ul \{ list-style-type/)
  })

  it('a list item that carries its own clause number shows no bullet as well', () => {
    const html = blockToHtml('l', '- 1.1. **Agreement:** means the terms\n- 2.2 The Agreement applies\n- b) Subscription\n- (iv) Fees\n- plain item')
    expect(html).toBe(
      '<ul data-id="l"><li data-own-number>1.1. <strong>Agreement:</strong> means the terms</li><li data-own-number>2.2 The Agreement applies</li>' +
        '<li data-own-number>b) Subscription</li><li data-own-number>(iv) Fees</li><li>plain item</li></ul>',
    )
    expect(css).toMatch(/\.rqp-live li\[data-own-number\][^{]*\{[^}]*list-style-type:\s*none/)
    // read back exactly as stored
    expect(elementToMd(e('ul', [e('li', [t('1.1. Agreement')], { 'data-own-number': '' }), e('li', [t('plain item')])]))).toBe('- 1.1. Agreement\n- plain item')
  })

  it('a bullet list with no numbers of its own is drawn as before, with bullets', () => {
    expect(blockToHtml('l', bulletMd)).toBe('<ul data-id="l"><li>alexexpha <strong>_bexeta_</strong> _gamma_ delta</li><li>second bullet</li></ul>')
  })

  it('a list inside a list is shown as nested lists, still not edited, and read back as stored', () => {
    const md = '- one\n  - one a\n    - one a i\n- two\n  1. two first'
    const html = blockToHtml('n', md)
    expect(html).toContain('contenteditable="false"')
    expect(html).toContain(
      '<ul><li>one<ul><li>one a<ul><li>one a i</li></ul></li></ul></li><li>two<ol><li>two first</li></ol></li></ul>',
    )
    // the words drawn carry no markdown markers (the stored markdown rides in data-md)
    expect(html.replace(/data-md="[^"]*"/, '')).not.toContain('- one')
    const node = { nodeType: 1, nodeName: 'DIV', textContent: '', childNodes: [], getAttribute: (n: string) => (n === 'contenteditable' ? 'false' : n === 'data-md' ? md : null) }
    expect(elementToMd(node)).toBe(md)
  })

  it('a nested list keeps tenant words as words', () => {
    const html = blockToHtml('n', '- <b onclick=x>\n  - <script>y</script>')
    expect(html).not.toMatch(/<b |<script/)
  })

  it('takes the file’s indent and bullet for a list, drawn only, and the paragraphs after it keep their lines', () => {
    const lines = [
      { text: 'Before.', runs: [{ text: 'Before.', size: 11 }] },
      { text: 'alexexpha _bexeta_ _gamma_ delta ', runs: [{ text: 'alexexpha _bexeta_ _gamma_ delta ', size: 11 }], look: 'margin-left:47px;text-indent:-19px', mark: '➢' },
      { text: 'second bullet ', runs: [{ text: 'second bullet ', size: 11 }], look: 'margin-left:47px;text-indent:-19px', mark: '➢' },
      ...Array.from({ length: 12 }, (_, i) => ({ text: `filler ${i}`, runs: [{ text: `filler ${i}`, size: 11 }] })),
      { text: 'After the list.', runs: [{ text: 'After the list.', size: 11 }], look: 'text-align:center' },
    ]
    const many = Array.from({ length: 12 }, (_, i) => `- filler ${i}`).join('\n')
    const html = drawPage(
      [
        { id: 'p0', md: 'Before.' },
        { id: 'l1', md: bulletMd },
        { id: 'l2', md: many },
        { id: 'p1', md: 'After the list.' },
      ],
      new Map([
        ['p0', { type: 'paragraph', text: 'Before.' }],
        ['l1', { type: 'list', text: 'alexexpha _bexeta_ _gamma_ delta second bullet' }],
        ['l2', { type: 'list', text: 'filler' }],
        ['p1', { type: 'paragraph', text: 'After the list.' }],
      ]),
      [{ lines }],
    )
    expect(html).toContain('<ul data-id="l1" style="padding-left:47px;--mark:&quot;➢&quot;">')
    // drawing only: a list claims no file line, so the paragraph after it is matched exactly as on
    // main (here, 14 lines past it: not found, drawn plain), and a later save keeps what main keeps
    expect(html).toContain('<p data-id="p1">After the list.</p>')
    expect(css).toMatch(/\.rqp-live ul\[style\*="--mark"\] > li:not\(\[data-own-number\]\)::marker\s*\{[^}]*content:\s*var\(--mark\)/)
  })

  it('a list with no file line, or a file line with no bullet, is drawn as its markdown says', () => {
    const k = new Map([['l1', { type: 'list', text: 'x' }]])
    expect(drawPage([{ id: 'l1', md: bulletMd }], k, [])).toBe(blockToHtml('l1', bulletMd))
    const html = drawPage([{ id: 'l1', md: '- second bullet' }], k, [{ lines: [{ text: 'second bullet', runs: [{ text: 'second bullet' }], look: 'margin-left:47px;text-indent:-19px' }] }])
    expect(html).toBe('<ul data-id="l1" style="padding-left:47px"><li>second bullet</li></ul>')
  })

  it('a list never moves the lines the blocks after it are matched to (review)', () => {
    const blocks = [
      { id: 'l1', md: '- second bullet' },
      { id: 'p1', md: 'Clause one.' },
      { id: 'p2', md: 'Clause two.' },
    ]
    const kinds = new Map([
      ['l1', { type: 'list', text: 'second bullet' }],
      ['p1', { type: 'paragraph', text: 'Clause one.' }],
      ['p2', { type: 'paragraph', text: 'Clause two.' }],
    ])
    const ln = (text: string, look?: string) => ({ text, runs: [{ text, size: 11 }], look })
    // the list's words are found only on a later line: it must not take the clauses' lines away
    const lines = [ln('Clause one.', 'text-align:center'), ln('Clause two.', 'text-align:right'), ln('second bullet', 'margin-left:47px;text-indent:-19px')]
    const html = drawPage(blocks, kinds, [{ lines }])
    const without = drawPage(blocks.slice(1), kinds, [{ lines }])
    expect(html).toContain(without)
    expect(html).toMatch(/<p data-id="p1" style="text-align:center/)
  })

  it('a list whose items do not all match the file lines in order takes no look', () => {
    const k = new Map([['l1', { type: 'list', text: 'x' }]])
    const ln = (text: string) => ({ text, runs: [{ text }], look: 'margin-left:47px;text-indent:-19px', mark: '•' })
    expect(drawPage([{ id: 'l1', md: '- first item here\n- quite other words' }], k, [{ lines: [ln('first item here'), ln('nothing like it at all')] }])).toBe(
      blockToHtml('l1', '- first item here\n- quite other words'),
    )
  })

  it('a word that only looks like a number keeps its bullet (review)', () => {
    for (const w of ['mid. term review', 'v. Smith', '2.5 hours a week', 'dim) light', 'I agree', 'e.g. this']) {
      expect(blockToHtml('l', `- ${w}`)).toBe(`<ul data-id="l"><li>${w}</li></ul>`)
    }
    for (const w of ['1. One', '1.1. Agreement', '2.2 The Agreement', '(iv) Fees', 'iv) Fees', '(a) Term', 'b) Term', '(12) Notices', '**1.** Bold']) {
      expect(blockToHtml('l', `- ${w}`)).toContain('<li data-own-number>')
    }
  })
})

// A synthetic Word file (2026-11-11, audit of #475): a numbered list in three levels, and a table
// whose cells are shaded (w:shd fill). The page drew every nested number as 1., 2. and every cell
// unshaded — the header's white words on a navy fill were drawn white on white.
describe('a list’s levels and a table’s cell colours, drawn as the file draws them (2026-11-11)', () => {
  const css = readFileSync(resolve(__dirname, '../clavia/clavia.css'), 'utf8')
  const md = (html: string) => readBack(html).map(elementToMd)

  it('a numbered list inside a list counts in Word’s order: 1. then a. then i.', () => {
    expect(css).toMatch(/\.rqp-live :is\(ul, ol\) ol[^{,]*\{[^}]*list-style-type:\s*lower-alpha/)
    expect(css).toMatch(/\.rqp-live :is\(ul, ol\) :is\(ul, ol\) ol[^{,]*\{[^}]*list-style-type:\s*lower-roman/)
    // the fourth level starts again at 1., as Word's does
    expect(css).toMatch(/\.rqp-live :is\(ul, ol\) :is\(ul, ol\) :is\(ul, ol\) ol[^{,]*\{[^}]*list-style-type:\s*decimal/)
  })

  it('a nested list is still drawn from its markdown and read back exactly as stored', () => {
    const stored = '1. Top one\n   1. Nested one\n   2. Nested two\n      1. Deep one\n2. Top two'
    const html = blockToHtml('n', stored)
    expect(html).toContain('<ol><li>Top one<ol><li>Nested one</li><li>Nested two<ol><li>Deep one</li></ol></li></ol></li><li>Top two</li></ol>')
    expect(md(html)).toEqual([stored])
    expect(planSave(3, [{ id: 'n', hash: 'h', md: stored }], readBack(html).map((el) => ({ id: 'n', md: elementToMd(el) }))).body.ops).toEqual([])
  })

  it('an item inside a nested list that carries its own number shows no bullet too', () => {
    const stored = '- Bullet\n  - (a) Own lettered\n  - plain sub'
    const html = blockToHtml('n', stored)
    expect(html).toContain('<ul><li>Bullet<ul><li data-own-number>(a) Own lettered</li><li>plain sub</li></ul></li></ul>')
    expect(md(html)).toEqual([stored])
  })

  it('reads a cell’s fill: a colour, never none, transparent, white or auto', () => {
    expect(cellFill('rgb(255, 255, 0)')).toBe('#ffff00')
    expect(cellFill('rgb(31, 56, 100)')).toBe('#1f3864')
    for (const none of ['rgba(0, 0, 0, 0)', 'transparent', 'rgb(255, 255, 255)', 'auto', '', undefined]) expect(cellFill(none)).toBeUndefined()
  })

  it('draws a cell in the file’s fill, its words light on a dark fill so they can be read', () => {
    const borders: [string, string, string, string] = ['0', '0', '0', '0']
    expect(cellLook({ textAlign: 'left', bold: false, borders, fill: 'rgb(255, 255, 0)' })).toContain('background:#ffff00')
    expect(cellLook({ textAlign: 'left', bold: false, borders, fill: 'rgb(255, 255, 0)' })).not.toContain('color:')
    const dark = cellLook({ textAlign: 'left', bold: false, borders, fill: 'rgb(31, 56, 100)' })
    expect(dark).toContain('background:#1f3864')
    expect(dark).toContain('color:#ffffff')
    // no fill, white or auto: drawn as before
    const plain = cellLook({ textAlign: 'left', bold: false, borders })
    expect(cellLook({ textAlign: 'left', bold: false, borders, fill: 'rgb(255, 255, 255)' })).toBe(plain)
    expect(cellLook({ textAlign: 'left', bold: false, borders, fill: 'rgba(0, 0, 0, 0)' })).toBe(plain)
    expect(plain).toContain('background:transparent')
  })

  it('a shaded table is drawn in its fills and read back exactly as stored', () => {
    const stored = '| Head one | Head two |\n| --- | --- |\n| Yellow cell | Plain cell |'
    const borders: [string, string, string, string] = ['1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)', '1px solid rgb(0, 0, 0)']
    const look = (fill?: string) => cellLook({ textAlign: 'left', bold: false, borders, fill })
    const file = { width: 600, rows: [[look('rgb(31, 56, 100)'), look('rgb(31, 56, 100)')], [look('rgb(255, 255, 0)'), look()]] }
    const html = drawPage([{ id: 't1', md: stored }], new Map(), [], [file])
    expect(html).toMatch(/<th style="[^"]*background:#1f3864[^"]*color:#ffffff[^"]*">Head one<\/th>/)
    expect(html).toMatch(/<td style="[^"]*background:#ffff00[^"]*">Yellow cell<\/td>/)
    expect(html).toMatch(/<td style="[^"]*background:transparent[^"]*">Plain cell<\/td>/)
    // drawing only: what is read back and saved is the stored table, as without the file's look
    expect(md(html)).toEqual([stored])
    expect(md(html)).toEqual(md(drawPage([{ id: 't1', md: stored }], new Map(), [])))
    expect(planSave(3, [{ id: 't1', hash: 'h', md: stored }], [{ id: 't1', md: md(html)[0] }]).body.ops).toEqual([])
  })
})
