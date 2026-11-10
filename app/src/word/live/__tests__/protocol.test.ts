import { describe, expect, it } from 'vitest'
import { readCommentOps, readEdits } from '../protocol'

describe('readEdits (the `changes` answer)', () => {
  const good = {
    kind: 'replace',
    blocks: ['b1'],
    wordBlocks: ['b1'],
    wordWas: ['Two years.'],
    after: { blockId: 'b0', text: '2. Term', key: '2term' },
    before: null,
    markdown: 'Three years.',
    ooxml: '<pkg:package/>',
    paragraphs: [
      {
        style: 'Normal',
        align: 'Justified',
        runs: [{ t: 'Three' }, { t: ' (3)', mark: 'ins', by: 'Ana', at: '2026-11-10T09:00:00Z', b: true }, { t: ' two', mark: 'del', by: 'Ana' }, { t: '' }],
      },
    ],
  }

  it('keeps the paragraphs and runs, and drops what it does not use', () => {
    expect(readEdits([good])).toEqual([
      {
        kind: 'replace',
        after: { text: '2. Term', key: '2term' },
        before: null,
        wordWas: ['Two years.'],
        paragraphs: [
          {
            style: 'Normal',
            align: 'Justified',
            runs: [{ t: 'Three' }, { t: ' (3)', b: true, mark: 'ins', by: 'Ana', at: '2026-11-10T09:00:00Z' }, { t: ' two', mark: 'del', by: 'Ana' }],
          },
        ],
      },
    ])
  })

  it('an edit whose neighbour has no key, or whose kind is unknown, is skipped', () => {
    expect(readEdits([{ ...good, after: { text: '***' } }])).toEqual([])
    expect(readEdits([{ ...good, kind: 'move' }])).toEqual([])
    expect(readEdits('not a list')).toEqual([])
  })

  it('an insert with no usable paragraph is skipped rather than turned into a delete', () => {
    expect(readEdits([{ ...good, kind: 'insert', paragraphs: [{ style: 'Normal' }] }])).toEqual([])
    expect(readEdits([{ ...good, kind: 'delete', paragraphs: [] }])).toHaveLength(1)
  })
})

describe('readCommentOps (the `comments` answer)', () => {
  it('reads each op it can make', () => {
    expect(
      readCommentOps([
        { op: 'resolve', id: '3', threadId: 'e_1' },
        { op: 'reopen', id: '4' },
        { op: 'reply', id: '3', text: 'Ana Ortiz: agreed', threadId: 'e_1' },
        { op: 'delete', id: '5' },
        { op: 'add', threadId: 'e_2', quote: 'ten years', search: 'ten years', occurrence: 1, text: 'Ana Ortiz: too long', resolved: false, replies: ['Roger: ok', ''] },
      ]),
    ).toEqual([
      { op: 'resolve', id: '3' },
      { op: 'reopen', id: '4' },
      { op: 'reply', id: '3', text: 'Ana Ortiz: agreed' },
      { op: 'delete', id: '5' },
      { op: 'add', quote: 'ten years', search: 'ten years', occurrence: 1, text: 'Ana Ortiz: too long', resolved: false, replies: ['Roger: ok'] },
    ])
  })

  it('leaves out ops with no comment id, no words, or an unknown name', () => {
    expect(
      readCommentOps([{ op: 'resolve' }, { op: 'reply', id: '1' }, { op: 'add', quote: '', text: 'x' }, { op: 'move', id: '1' }]),
    ).toEqual([])
  })

  it('an occurrence that is not a whole number reads as none', () => {
    const [op] = readCommentOps([{ op: 'add', quote: 'q', text: 't', occurrence: null }])
    expect(op).toMatchObject({ op: 'add', occurrence: null, search: 'q' })
  })
})
