import { describe, expect, it } from 'vitest'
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
