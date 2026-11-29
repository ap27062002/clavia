import { describe, expect, it } from 'vitest'
import { hasDescriptionLine, matchesSkill, parseSkillMarkdown, skillFromFile, skillRequest, skillsOf, updatedAgo } from './skills'

const row = (over: Record<string, unknown>) => ({
  id: 'e_1',
  name: 'nda-checker',
  description: 'Checks an NDA',
  skill: '---\nname: nda-checker\ndescription: Checks an NDA\n---\n\n# NDA\n\nLook at the term.',
  accessibleTo: ['ai_agent/clavia_agent'],
  isHidden: false,
  ownerUserId: '51870',
  modifiedTime: 1000,
  ...over,
})

describe('skills list', () => {
  it('keeps only Clavia skills people added, newest first, You for my own', () => {
    const rows = [
      row({ id: 'a', modifiedTime: 1 }),
      row({ id: 'b', modifiedTime: 3, ownerUserId: '9' }),
      row({ id: 'clavia_request_assistant_skill' }),
      row({ id: 'hidden', isHidden: true }),
      row({ id: 'es', accessibleTo: ['ai_agent/enterprise_search_agent'] }),
    ]
    const list = skillsOf(rows, '51870')
    expect(list.map((s) => s.id)).toEqual(['b', 'a'])
    expect(list.map((s) => s.mine)).toEqual([false, true])
    expect(list[1]!.body).toBe('# NDA\n\nLook at the term.')
  })
  it('nobody signed in owns nothing', () => {
    expect(skillsOf([row({})], undefined)[0]!.mine).toBe(false)
  })
})

describe('SKILL.md', () => {
  it('reads the front matter and the body', () => {
    expect(parseSkillMarkdown('---\nname: "a b"\ndescription: when x\n---\n\nbody')).toEqual({ name: 'a b', description: 'when x', body: 'body' })
  })
  it('a file with no front matter is all body', () => {
    expect(parseSkillMarkdown('# Hi')).toEqual({ name: '', description: '', body: '# Hi' })
  })
  it('an uploaded file with no front matter takes its name from the file and its description from the first line', () => {
    expect(skillFromFile('lease-review.md', '# Review a lease\n\nSteps')).toEqual({ name: 'lease-review', description: 'Review a lease', body: '# Review a lease\n\nSteps' })
  })
  it('a file called SKILL.md with no name asks for one', () => {
    expect(skillFromFile('SKILL.md', 'x').name).toBe('')
  })
  it('a file whose front matter gives a name and no description asks for one, taking nothing from the file name or the first line', () => {
    expect(skillFromFile('lease-review.md', '---\nname: lease-review\n---\nBody line.')).toEqual({
      name: 'lease-review',
      description: '',
      body: 'Body line.',
    })
  })
  it('a file whose front matter gives a description and no name asks for the name', () => {
    expect(skillFromFile('lease-review.md', '---\ndescription: Review a lease\n---\nBody line.')).toEqual({
      name: '',
      description: 'Review a lease',
      body: 'Body line.',
    })
  })
  it('a file whose front matter gives neither a name nor a description asks for both', () => {
    expect(skillFromFile('lease-review.md', '---\n---\nBody line.')).toEqual({
      name: '',
      description: '',
      body: 'Body line.',
    })
  })
  it('a file whose front matter holds only other keys asks for both too', () => {
    expect(skillFromFile('lease-review.md', '---\nallowed-tools: Read\n---\nBody line.')).toEqual({
      name: '',
      description: '',
      body: 'Body line.',
    })
  })
})

describe('search and time', () => {
  const s = skillsOf([row({})], '1')[0]!
  it('matches every word in any order in name or description', () => {
    expect(matchesSkill(s, 'nda checks')).toBe(true)
    expect(matchesSkill(s, 'lease')).toBe(false)
    expect(matchesSkill(s, '  ')).toBe(true)
  })
  it('says how long ago as the enterprise chat does', () => {
    const now = 100 * 86400000
    expect(updatedAgo(now - 3 * 3600000, now)).toBe('3h ago')
    expect(updatedAgo(now - 12 * 86400000, now)).toBe('12d ago')
    expect(updatedAgo(now - 31 * 86400000, now)).toBe('1mo ago')
  })
})

describe('the call', () => {
  it('sends every parameter, blanks for the ones not given', () => {
    const r = skillRequest({ op: 'delete', skillId: 'e_1' })
    expect(r.inputs.parameters).toMatchObject({ op: 'delete', skillId: 'e_1', name: '', description: '', body: '' })
    expect(r.inputs.automationId).toBe('6afb046bd2aaf318a5db7891')
  })
})

describe('the front matter reader', () => {
  it('reads the JSON-quoted values the automation writes, colons, hashes and escapes kept', () => {
    const md = '---\nname: "lb \\"q\\""\ndescription: "Use when: an NDA arrives #fast"\n---\n\nBody'
    expect(parseSkillMarkdown(md)).toEqual({ name: 'lb "q"', description: 'Use when: an NDA arrives #fast', body: 'Body' })
  })
  it('reads single-quoted values', () => {
    expect(parseSkillMarkdown("---\nname: 'it''s'\ndescription: 'a: b'\n---\nx").name).toBe("it's")
    expect(parseSkillMarkdown("---\nname: 'it''s'\ndescription: 'a: b'\n---\nx").description).toBe('a: b')
  })
  it('folds a > block and keeps a | block', () => {
    const folded = parseSkillMarkdown('---\nname: x\ndescription: >-\n  Use when an NDA\n  arrives.\n---\nBody')
    expect(folded.description).toBe('Use when an NDA arrives.')
    expect(folded.body).toBe('Body')
    const literal = parseSkillMarkdown('---\ndescription: |\n  line one\n  line two\nname: y\n---\n')
    expect(literal).toMatchObject({ name: 'y', description: 'line one\nline two' })
  })
  it('drops a plain value comment', () => {
    expect(parseSkillMarkdown('---\nname: nda # note\ndescription: d\n---\n').name).toBe('nda')
  })
  it('tells a description line left empty from one that is missing (LB-1315)', () => {
    expect(hasDescriptionLine('---\nname: x\ndescription: when y\n---\nBody')).toBe(true)
    expect(hasDescriptionLine('---\nname: x\ndescription: ""\n---\nBody')).toBe(true)
    expect(hasDescriptionLine('---\nname: x\ndescription:\n---\nBody')).toBe(true)
    expect(hasDescriptionLine('---\nname: x\n---\nBody')).toBe(false)
    expect(hasDescriptionLine('Body only')).toBe(false)
    expect(parseSkillMarkdown('---\nname: x\ndescription: ""\n---\nBody').description).toBe('')
  })
  it('an uploaded file with a block description takes it whole', () => {
    expect(skillFromFile('a.md', '---\nname: lease\ndescription: >\n  Review a\n  lease\n---\nText')).toEqual({
      name: 'lease',
      description: 'Review a lease',
      body: 'Text',
    })
  })
})
