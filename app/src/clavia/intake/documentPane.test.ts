// What the request's document pane does with the DOCUMENT_EDITING switch off (view only, the
// default) and on (main's editor). Each helper takes the switch as its last argument, so both
// settings are tested here whatever the build says.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { editBlockedBy } from '@/data/liveDoc'
import { webHostFrom, type WebHostOptions } from '@/documentHost/web/webHost'
import type { IntakeDocument } from '@/clavia/data/intake'
import { VIEW_ONLY_REASON, writeLock } from './documentEditing'
import { anchorableFor, makesOwnDocOnOpen, olderVersionPaneLine, viewPane, wantsWords } from './documentPane'
import type { LiveVersion } from './requestDocuments'
import { VersionText } from './VersionText'

const doc = { id: 'd1', artifactId: 'a1', versions: [] } as unknown as IntakeDocument
const docxVer = { url: '/api/file/v1.docx', file: 'v1.docx', revision: 3 } as unknown as LiveVersion
const textVer = { file: 'notes.txt', blocks: [{ v: 'Clause one' }] } as unknown as LiveVersion

// Review of PR #478 (2026-11-13): with the switch off, the Playbook and Ask tabs still offered
// Apply, Accept and Undo to legal, and those write to the live doc (/api/doc). Off, the document
// takes no edit from the app: the tabs' host is locked with a plain view-only reason.
describe('writing from the Playbook and Ask tabs follows the switch', () => {
  const open = editBlockedBy({ legal: true, latest: true, artifactId: 'a1' })

  it('off: every document is locked with the view-only reason, even one legal could edit', () => {
    expect(open).toBeNull()
    expect(writeLock(open, false)).toBe(VIEW_ONLY_REASON)
    expect(writeLock('Out for signature or signed, so it is read only.', false)).toBe(VIEW_ONLY_REASON)
  })

  it('on: the page’s own reason, as on main', () => {
    expect(writeLock(open, true)).toBeNull()
    expect(writeLock('Out for signature or signed, so it is read only.', true)).toBe('Out for signature or signed, so it is read only.')
  })

  it('off: Apply is refused with that reason and nothing is sent to the document', async () => {
    const callDoc = vi.fn(async () => ({}))
    const host = webHostFrom({
      callDoc,
      changeComment: async () => ({}),
      doc: { id: 'd1', title: 'NDA', requestId: 'RQ-1', artifactId: 'a1' },
      me: () => ({}),
      page: () => null,
      locked: () => writeLock(open, false),
      marker: () => null,
    } as unknown as WebHostOptions)
    // the tabs draw no Apply, Undo or Accept while writeBlocked gives a reason
    expect(host.writeBlocked?.()).toBe(VIEW_ONLY_REASON)
    const clause = { id: 'c', title: 'Term', diffHtml: 'lasts <del>two</del><ins>three</ins> years' }
    const outcome = await host.apply({ clause, records: {}, mode: 'tracked' } as never)
    expect(outcome.code).toBe('read-only')
    expect(callDoc).not.toHaveBeenCalled()
  })

  // Re-check of PR #478 (2026-11-13): undo and undo-accept did not read the lock, so an Undo left
  // on show (disabled, not hidden, on a clause card) could still write. Off, they write nothing.
  it('off: Undo and undo of an accept are refused too, and nothing is sent', async () => {
    const callDoc = vi.fn(async () => ({}))
    const host = webHostFrom({
      callDoc,
      changeComment: async () => ({}),
      doc: { id: 'd1', title: 'NDA', requestId: 'RQ-1', artifactId: 'a1' },
      me: () => ({}),
      page: () => null,
      locked: () => writeLock(open, false),
      marker: () => null,
    } as unknown as WebHostOptions)
    const clause = { id: 'c', title: 'Term', diffHtml: 'x' }
    const applied = { revision: 1, tracked: true, at: '', written: [{ id: 'b1', ids: ['b1'], before: 'a', after: 'b' }] }
    const records = { c: { web: applied }, 'accept:c': { web: applied } } as never
    const undone = await host.undo({ clause, records } as never)
    expect(undone.reason).toBe(VIEW_ONLY_REASON)
    expect(undone.records).toBe(records)
    const unaccepted = await host.undoAccept({ clause, records } as never)
    expect(unaccepted.code).toBe('read-only')
    expect(unaccepted.records).toBe(records)
    expect(callDoc).not.toHaveBeenCalled()
  })
})

describe('which way the pane is drawn', () => {
  it('off: the view-only viewer picks the version’s Word file', () => {
    const pane = viewPane({ doc, ver: docxVer, latest: false, withEdits: false }, false)
    expect(pane?.drawsWord).toBe(true)
    expect(pane?.choice.k).not.toBe('none')
  })

  it('off: a version with no Word file and no live doc is its stored text', () => {
    const pane = viewPane({ doc: { ...doc, artifactId: undefined } as IntakeDocument, ver: textVer, latest: true, withEdits: false }, false)
    expect(pane?.drawsWord).toBe(false)
  })

  it('on: no viewer at all; the editor draws the pane', () => {
    expect(viewPane({ doc, ver: docxVer, latest: true, withEdits: false }, true)).toBeNull()
  })
})

describe('when the version’s words are read (LB-580)', () => {
  const base = { typesHere: false, readsLive: false, docxUrl: '/v1.docx', docxState: 'failed' as const, drawsWord: true, viewFailed: true, hasBlocks: false }

  it('off: when the viewer could not draw the Word file', () => {
    expect(wantsWords({ ...base, docxState: 'loading' }, false)).toBe(true)
    expect(wantsWords({ ...base, viewFailed: false }, false)).toBe(false)
    expect(wantsWords({ ...base, hasBlocks: true }, false)).toBe(false)
  })

  it('on: when main’s Word preview failed and the editor is not on show', () => {
    expect(wantsWords({ ...base, viewFailed: false }, true)).toBe(true)
    expect(wantsWords({ ...base, docxState: 'drawn' }, true)).toBe(false)
    expect(wantsWords({ ...base, typesHere: true }, true)).toBe(false)
    expect(wantsWords({ ...base, readsLive: true }, true)).toBe(false)
  })
})

describe('when selecting words starts a comment', () => {
  const base = { snapEdits: false, typesHere: false, readsLive: false, showDocx: false, docxState: undefined, hasText: true, drawsWord: false, hasBlocks: true }

  it('off: only on stored text; never on the Word file, whose frame cannot be selected in', () => {
    expect(anchorableFor(base, false)).toBe(true)
    expect(anchorableFor({ ...base, drawsWord: true }, false)).toBe(false)
    expect(anchorableFor({ ...base, snapEdits: true }, false)).toBe(false)
    // the editor's states mean nothing with the switch off
    expect(anchorableFor({ ...base, hasBlocks: false, typesHere: true }, false)).toBe(false)
  })

  it('on: in the editor, the live doc read only, a drawn preview, or stored text, as on main', () => {
    expect(anchorableFor({ ...base, hasText: false, typesHere: true }, true)).toBe(true)
    expect(anchorableFor({ ...base, hasText: false, readsLive: true }, true)).toBe(true)
    expect(anchorableFor({ ...base, showDocx: true, docxState: 'drawn' }, true)).toBe(true)
    expect(anchorableFor({ ...base, showDocx: true, docxState: 'loading' }, true)).toBe(false)
    expect(anchorableFor({ ...base, typesHere: true, snapEdits: true }, true)).toBe(false)
  })
})

describe('the version’s stored text, one component for both settings (VersionText)', () => {
  const tracked = { blocks: [{ v: 'Fee is <del data-name="Ann">ten</del><ins data-name="Ann">five</ins>.' }] } as unknown as LiveVersion
  const draw = (ver: LiveVersion, mode: boolean, loading = false) =>
    renderToStaticMarkup(createElement(VersionText, { ver, blocks: ver.blocks, loading, tracked: mode }))

  it('on: plain paragraphs, the marks as words, exactly as main draws them', () => {
    expect(draw(tracked, false)).toBe(
      '<div class="doc-page rqp-page"><p class="doc-p">Fee is &lt;del data-name=&quot;Ann&quot;&gt;ten&lt;/del&gt;&lt;ins data-name=&quot;Ann&quot;&gt;five&lt;/ins&gt;.</p></div>',
    )
  })

  it('off: tracked changes always shown, red and green (TrackedLine)', () => {
    const html = draw(tracked, true)
    expect(html).toContain('<p class="doc-p rqp-rl">Fee is <del')
    expect(html).toContain('>ten</del><ins')
  })

  it('both: a saved comparison is drawn from its marks; no text says why', () => {
    const cmp = { redline: [{ t: 'p', spans: [{ k: 'eq', s: 'a ' }, { k: 'ins', s: 'b' }] }] } as unknown as LiveVersion
    for (const mode of [true, false]) expect(draw(cmp, mode)).toBe('<div class="doc-page rqp-page"><p class="doc-p rqp-rl">a <ins>b</ins></p></div>')
    const file = { file: 'v1.pdf' } as unknown as LiveVersion
    expect(draw(file, false)).toContain('This version is the file “v1.pdf”. Download it to read it.')
    // a document still opening says so in words, as the prototype's panel does (LB-571)
    const waiting = draw(file, true, true)
    expect(waiting).toContain('<div class="rqp-loading" role="status">Reading the words of this version…</div>')
  })
})

// Review of PR #478 at 779a4542: LB-561 makes an editable doc for a version that has none as legal
// opens it (`op: "ownDoc"`). With the document view only, opening a version makes nothing; Open in
// Word (a click) still makes it. The request page and the chat panel both ask this one rule.
describe('opening a version makes no doc while the document is view only', () => {
  it('off: never, even for legal on a version with no doc of its own', () => {
    expect(makesOwnDocOnOpen(true, false)).toBe(false)
  })
  it('on: as LB-561 decides (needsOwnDoc)', () => {
    expect(makesOwnDocOnOpen(true, true)).toBe(true)
    expect(makesOwnDocOnOpen(false, true)).toBe(false)
  })
})

// Coordinator's browser check of PR #478 at 779a4542: with the switch off, on an older version stored
// before every version was editable, the Playbook tab said "Can't read this document. Upload it again
// as a new version to review it here." That is wrong in view only: nothing needs uploading, the tabs
// read a version's editable copy and opening a version no longer makes one. They now say so.
describe('the Playbook and Ask tabs on an older version with no editable copy', () => {
  const older = { hasDoc: false, newest: false, newestLabel: 'v3' }
  it('off: say the tab reads the newest version, and how to get there', () => {
    expect(olderVersionPaneLine('playbook', older, false)).toBe('Playbooks review the newest version here. Switch to v3 to run one.')
    expect(olderVersionPaneLine('ask', older, false)).toBe('Ask Clavia reads the newest version here. Switch to v3 to ask about it.')
  })
  it('off: nothing to say on a version that has a copy, or on the newest', () => {
    expect(olderVersionPaneLine('playbook', { ...older, hasDoc: true }, false)).toBeNull()
    expect(olderVersionPaneLine('playbook', { ...older, newest: true }, false)).toBeNull()
  })
  it('on: nothing; the kept editor makes the version its copy as it opens (LB-561)', () => {
    expect(olderVersionPaneLine('playbook', older, true)).toBeNull()
  })
})
