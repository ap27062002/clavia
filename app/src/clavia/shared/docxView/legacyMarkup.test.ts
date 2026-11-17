// loop3 bug hunt: Word markup docx-preview never draws. A file with no font size anywhere (Word:
// 10pt), lists that take their levels from a numbering style (w:numStyleLink), and legacy form
// fields (FORMCHECKBOX, FORMDROPDOWN) whose box or choice Word draws from w:ffData.
import { describe, expect, it } from 'vitest'
import { docxBodyText } from '@/clavia/shared/docxText'
import { withDefaultFontSize } from './docDefaults'
import { drawFormFields } from './formFields'
import { foldLevelOverrides, levelRestarts, resolveStyleLinks, startOverrides, withListLevels } from './numberCounters'

const STYLES = (defaults: string, rest = '') => `<w:styles xmlns:w="w">${defaults}${rest}</w:styles>`

describe('a file that sets no font size is drawn at Word’s 10pt', () => {
  it('adds sz 20 (and szCs) to the run defaults when they set no size', () => {
    const xml = STYLES('<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults>')
    const out = withDefaultFontSize(xml)
    expect(out).toContain('<w:rPr><w:rFonts w:ascii="Times New Roman"/><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr>')
  })

  it('keeps a size the run defaults set, and adds only the missing one', () => {
    const both = STYLES('<w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:rPrDefault></w:docDefaults>')
    expect(withDefaultFontSize(both)).toBe(both)
    const cs = STYLES('<w:docDefaults><w:rPrDefault><w:rPr><w:szCs w:val="22"/></w:rPr></w:rPrDefault></w:docDefaults>')
    expect(withDefaultFontSize(cs)).toContain('<w:rPr><w:szCs w:val="22"/><w:sz w:val="20"/></w:rPr>')
  })

  it('writes the run defaults where the file has none, or an empty one', () => {
    const none = STYLES('', '<w:style w:styleId="Normal"/>')
    expect(withDefaultFontSize(none)).toBe(
      STYLES('<w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:rPrDefault></w:docDefaults>', '<w:style w:styleId="Normal"/>'),
    )
    expect(withDefaultFontSize(STYLES('<w:docDefaults><w:rPrDefault/><w:pPrDefault/></w:docDefaults>'))).toContain(
      '<w:rPrDefault><w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:rPrDefault><w:pPrDefault/>',
    )
    expect(withDefaultFontSize(STYLES('<w:docDefaults><w:pPrDefault/></w:docDefaults>'))).toContain(
      '<w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr></w:rPrDefault><w:pPrDefault/>',
    )
  })

  it('reads the run defaults’ own size, not the old size a tracked format change keeps (review of #770)', () => {
    const change = '<w:rPrChange w:id="1" w:author="A"><w:rPr><w:sz w:val="24"/></w:rPr></w:rPrChange>'
    const xml = STYLES(`<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial"/>${change}</w:rPr></w:rPrDefault></w:docDefaults>`)
    expect(withDefaultFontSize(xml)).toContain(`<w:rPr><w:rFonts w:ascii="Arial"/><w:sz w:val="20"/><w:szCs w:val="20"/>${change}</w:rPr></w:rPrDefault>`)
    const own = STYLES(`<w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/>${change}</w:rPr></w:rPrDefault></w:docDefaults>`)
    expect(withDefaultFontSize(own)).toBe(own)
  })

  it('leaves a part that is not a styles part as it is', () => {
    expect(withDefaultFontSize('')).toBe('')
  })
})

const run = (inner: string, rPr = '<w:rPr><w:b/></w:rPr>') => `<w:r>${rPr}${inner}</w:r>`
const field = (begin: string, instr: string, result = '', separate = true) =>
  run(begin) + run(`<w:instrText xml:space="preserve"> ${instr} </w:instrText>`) + (separate ? run('<w:fldChar w:fldCharType="separate"/>') : '') + result + run('<w:fldChar w:fldCharType="end"/>')
const begin = (ff = '') => (ff ? `<w:fldChar w:fldCharType="begin"><w:ffData>${ff}</w:ffData></w:fldChar>` : '<w:fldChar w:fldCharType="begin"/>')
const body = (p: string) => `<w:document><w:body><w:p>${p}</w:p></w:body></w:document>`
const text = (xml: string) => docxBodyText(xml, { formFieldsDrawn: true })

describe('legacy form fields are drawn as Word draws them', () => {
  it('a check box shows ☒ when checked, else its default, in the field’s own run format', () => {
    const checked = body(field(begin('<w:checkBox><w:default w:val="0"/><w:checked/></w:checkBox>'), 'FORMCHECKBOX'))
    const out = drawFormFields(checked)
    expect(out).toContain('<w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">☒</w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>')
    expect(text(checked)).toBe('☒')
    expect(text(body(field(begin('<w:checkBox><w:default w:val="1"/></w:checkBox>'), 'FORMCHECKBOX')))).toBe('☒')
    expect(text(body(field(begin('<w:checkBox><w:default w:val="1"/><w:checked w:val="0"/></w:checkBox>'), 'FORMCHECKBOX')))).toBe('☐')
    expect(text(body(field(begin('<w:checkBox><w:sizeAuto/><w:default w:val="0"/></w:checkBox>'), 'FORMCHECKBOX', '', false)))).toBe('☐')
  })

  it('an instruction split across runs is still read (review of #770)', () => {
    const split =
      run(begin('<w:checkBox><w:default w:val="1"/></w:checkBox>')) +
      run('<w:instrText xml:space="preserve"> FORM</w:instrText>') +
      run('<w:instrText xml:space="preserve">CHECKBOX </w:instrText>') +
      run('<w:fldChar w:fldCharType="end"/>')
    expect(text(body(split))).toBe('☒')
  })

  it('a field whose begin, instruction and end share one run is drawn, the run split around the box', () => {
    const one = run(`${begin('<w:checkBox><w:default w:val="0"/></w:checkBox>')}<w:instrText xml:space="preserve"> FORMCHECKBOX </w:instrText><w:fldChar w:fldCharType="end"/>`)
    const out = drawFormFields(body(run('<w:t>A </w:t>') + one + run('<w:t> B</w:t>')))
    expect(docxBodyText(out)).toBe('A ☐ B')
    // the split run is still well formed: every run opened is closed
    expect(out.match(/<w:r>/g)?.length).toBe(out.match(/<\/w:r>/g)?.length)
    expect(out).toContain('<w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">☐</w:t></w:r>')
  })

  it('a check box with no field data is an empty box', () => {
    expect(text(body(run('<w:t>Yes </w:t>') + field(begin(), 'FORMCHECKBOX')))).toBe('Yes ☐')
  })

  it('a drop-down shows the entry it chose (the first when none is chosen)', () => {
    const list = (pick: string) => `<w:ddList>${pick}<w:listEntry w:val="Zero"/><w:listEntry w:val="One &amp; only"/></w:ddList>`
    expect(text(body(field(begin(list('<w:result w:val="1"/>')), 'FORMDROPDOWN', '', false)))).toBe('One & only')
    expect(text(body(field(begin(list('')), 'FORMDROPDOWN')))).toBe('Zero')
    // a result the file saved is replaced by the chosen entry, not drawn as well
    expect(text(body(field(begin(list('<w:result w:val="1"/>')), 'FORMDROPDOWN', run('<w:t>Zero</w:t>'))))).toBe('One & only')
  })

  it('a text field keeps the text Word saved as its result', () => {
    const xml = body(field(begin('<w:textInput><w:default w:val="Default"/></w:textInput>'), 'FORMTEXT', run('<w:t>Typed</w:t>')))
    expect(drawFormFields(xml)).toBe(xml)
    expect(text(xml)).toBe('Typed')
  })

  it('other fields, and the text check of a view that draws no form fields, are left as they are', () => {
    const page = body(field(begin(), 'PAGE', run('<w:t>3</w:t>')))
    expect(drawFormFields(page)).toBe(page)
    const box = body(field(begin(), 'FORMCHECKBOX'))
    expect(docxBodyText(box)).toBe('')
  })
})

describe('a list that takes its levels from a numbering style (w:numStyleLink)', () => {
  const lvl = (i: number, text: string) => `<w:lvl w:ilvl="${i}"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="${text}"/></w:lvl>`
  const xml =
    '<w:numbering>' +
    `<w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="multilevel"/><w:styleLink w:val="LegalList"/>${lvl(0, 'Part %1')}${lvl(1, '%1-%2')}<w:lvl w:ilvl="2"><w:start w:val="1"/><w:lvlRestart w:val="0"/><w:lvlText w:val="[%3]"/></w:lvl></w:abstractNum>` +
    '<w:abstractNum w:abstractNumId="2"><w:multiLevelType w:val="multilevel"/><w:numStyleLink w:val="LegalList"/></w:abstractNum>' +
    '<w:num w:numId="3"><w:abstractNumId w:val="1"/></w:num><w:num w:numId="4"><w:abstractNumId w:val="2"/></w:num></w:numbering>'

  it('is given the levels of the numbering that defines the style', () => {
    const out = resolveStyleLinks(xml)
    const linking = /<w:abstractNum w:abstractNumId="2">([\s\S]*?)<\/w:abstractNum>/.exec(out)?.[1] ?? ''
    expect(linking).toContain('<w:lvlText w:val="Part %1"/>')
    expect(linking).toContain('<w:lvlText w:val="%1-%2"/>')
    expect(linking).toContain('<w:numStyleLink w:val="LegalList"/>')
    // the restart rules follow the levels
    expect(levelRestarts(out).get('4:2')).toBe(0)
  })

  it('keeps a level the linking numbering has itself, and leaves a part with no link as it is', () => {
    const own = xml.replace('<w:numStyleLink w:val="LegalList"/>', `<w:numStyleLink w:val="LegalList"/>${lvl(0, 'Own %1')}`)
    const linking = /<w:abstractNum w:abstractNumId="2">([\s\S]*?)<\/w:abstractNum>/.exec(resolveStyleLinks(own))?.[1] ?? ''
    expect(linking).toContain('Own %1')
    expect(linking).not.toContain('Part %1')
    expect(linking).toContain('%1-%2')
    const plain = xml.replace('<w:numStyleLink w:val="LegalList"/>', lvl(0, '%1.'))
    expect(resolveStyleLinks(plain)).toBe(plain)
    // a link to a style no numbering defines is left alone
    const dangling = xml.replace('<w:styleLink w:val="LegalList"/>', '')
    expect(resolveStyleLinks(dangling)).toBe(dangling)
  })

  it('a list overriding a level of a linked numbering still gets its own copy (foldLevelOverrides)', () => {
    const over = xml.replace(
      '<w:num w:numId="4"><w:abstractNumId w:val="2"/></w:num>',
      '<w:num w:numId="4"><w:abstractNumId w:val="2"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="2"/>' + lvl(0, 'Annex %1') + '</w:lvlOverride></w:num>',
    )
    const folded = foldLevelOverrides(resolveStyleLinks(over))
    const own = /<w:num w:numId="4"><w:abstractNumId w:val="([^"]+)"\/>/.exec(folded)?.[1]
    const copy = new RegExp(`<w:abstractNum w:abstractNumId="${own}">([\\s\\S]*?)</w:abstractNum>`).exec(folded)?.[1] ?? ''
    expect(copy).toContain('Annex %1')
    expect(copy).toContain('%1-%2')
    expect([...startOverrides(folded)]).toEqual([['4:0', 2]])
  })
})

describe('a list style that names its list but not its level', () => {
  const style = (id: string, numPr: string) => `<w:style w:styleId="${id}"><w:pPr><w:numPr>${numPr}</w:numPr></w:pPr></w:style>`
  const styles = (...s: string[]) => `<w:styles>${s.join('')}</w:styles>`

  it('is at the first level, as in Word', () => {
    expect(withListLevels(styles(style('LinkedItem', '<w:numId w:val="4"/>')))).toBe(styles(style('LinkedItem', '<w:ilvl w:val="0"/><w:numId w:val="4"/>')))
  })

  it('keeps the level a list level names it at (a w:lvl’s w:pStyle), and a level it names itself', () => {
    const named = styles(style('SubHeading', '<w:numId w:val="1"/>'))
    expect(withListLevels(named, '<w:lvl w:ilvl="2"><w:pStyle w:val="SubHeading"/></w:lvl>')).toBe(named)
    const both = styles(style('X', '<w:ilvl w:val="2"/><w:numId w:val="4"/>'))
    expect(withListLevels(both)).toBe(both)
    const none = styles(style('Z', '<w:numId w:val="0"/>'))
    expect(withListLevels(none)).toBe(none)
    const levelOnly = styles(style('Y', '<w:ilvl w:val="1"/>'))
    expect(withListLevels(levelOnly)).toBe(levelOnly)
  })
})
