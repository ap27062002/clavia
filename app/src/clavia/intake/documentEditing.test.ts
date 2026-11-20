// THE DOCUMENT_EDITING SWITCH (./documentEditing): the request's document is view only for now, and
// the editor is kept behind the switch (request 2026-11-11 and 2026-11-13). Off, the request page
// and the chat's side panel draw VersionDocxView; on, they draw LiveDocEditor, as before.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// the switch, read through a getter so each test can turn it
const flag = vi.hoisted(() => ({ on: false }))
vi.mock('@/clavia/intake/documentEditing', () => ({
  get DOCUMENT_EDITING() {
    return flag.on
  },
}))

// the two components the panel chooses between, drawn as markers
vi.mock('@/clavia/intake/editorParts', () => ({
  preloadEditorParts: async () => undefined,
  LiveDocEditor: (p: { readOnly?: boolean }) => createElement('i', { 'data-c': p.readOnly ? 'LiveDocEditor:ro' : 'LiveDocEditor' }),
}))
vi.mock('@/clavia/intake/VersionDocxView', () => ({
  default: () => createElement('i', { 'data-c': 'VersionDocxView' }),
}))
vi.mock('@/clavia/intake/EmailWithOutlook', () => ({ default: () => null }))
vi.mock('@/clavia/shared/Tip', () => ({ Tip: ({ children }: { children: unknown }) => children }))
// the person's own Outlook connection (legal-email.create.r.off-without-an-own-outlook-connection) is not what this tests
vi.mock('@/clavia/shared/useOwnConnection', () => ({ useOwnConnection: () => ({ own: 'found', connect: () => undefined }) }))
vi.mock('@/clavia/intake/CompareDialog', () => ({ isComparisonDoc: () => false, isRedlineVersion: () => false }))

// one request with one document, whose newest version is a Word file with a live doc
const signedIn = { loading: false, userId: 'u1', name: 'Asha', roleIds: ['legal'] }
const doc = { id: 'd1', artifactId: 'a1', locked: false, versions: [{ url: 'https://x/v1.docx', file: 'v1.docx' }] }
vi.mock('@/clavia/intake/requestDocuments', () => ({
  NO_WORD_FOR_REDLINE: '',
  SIGNED_NO_WORD: 'A signed document cannot be edited.',
  pdfComparison: () => false,
  readDocuments: () => [doc],
  shortTitle: () => 'NDA',
  showsSignedCard: () => false,
  useDocumentFiles: () => ({ download: () => undefined, openWord: () => undefined, busy: false }),
  wordLabel: () => 'Open in Word',
  wordOffForSigned: () => false,
}))
vi.mock('@/data', () => ({
  ENTITY: { legalActivity: 'legal_activity' },
  canEmail: () => false,
  editBlockedBy: ({ legal }: { legal: boolean }) => (legal ? null : 'Only legal can edit this document.'),
  failureMessage: () => '',
  isLegalUser: (me: { roleIds?: string[] }) => (me.roleIds ?? []).includes('legal'),
  useDocumentVersions: () => ({ data: [] }),
  useEmailCreate: () => ({ emailCreate: () => undefined }),
  useIntakeSettings: () => ({ data: [] }),
  usePeople: () => ({ me: { name: 'Asha' }, users: [] }),
  useRefresh: () => () => undefined,
  useRequest: () => ({ data: [{ id: 'r1', request_key: 'RQ-1' }], loading: false, error: null }),
  useRequestDocuments: () => ({ data: [{}], loading: false, error: null }),
  useSignedInUser: () => signedIn,
  useOwnVersionDoc: () => ({ ownVersionDoc: async () => 'own-doc', isPending: false }),
}))

async function panel(): Promise<string> {
  const { default: RequestDocumentArtifact } = await import('@/clavia/artifact/viewers/RequestDocumentArtifact')
  return renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(RequestDocumentArtifact, { documentId: 'd1', requestNumber: 'RQ-1' })),
  )
}

describe("the chat's side panel follows the switch (RequestDocumentArtifact)", () => {
  beforeEach(() => {
    signedIn.roleIds = ['legal']
  })
  afterEach(() => {
    flag.on = false
  })

  it('off (the default): the Word file, view only, and no editor', async () => {
    flag.on = false
    const html = await panel()
    expect(html).toContain('data-c="VersionDocxView"')
    expect(html).not.toContain('LiveDocEditor')
    expect(html).toContain('rqp-scroll is-frame')
  })

  it('off: outside legal it is the same view, with no read-only reason line', async () => {
    flag.on = false
    signedIn.roleIds = []
    const html = await panel()
    expect(html).toContain('data-c="VersionDocxView"')
    expect(html).not.toContain('Only legal can edit')
  })

  it('on: legal types into the editor, as before the view-only change', async () => {
    flag.on = true
    const html = await panel()
    expect(html).toContain('data-c="LiveDocEditor"')
    expect(html).not.toContain('VersionDocxView')
    expect(html).not.toContain('is-frame')
  })

  it('on: outside legal the editor reads the live doc, with its reason line', async () => {
    flag.on = true
    signedIn.roleIds = []
    const html = await panel()
    expect(html).toContain('data-c="LiveDocEditor:ro"')
    expect(html).toContain('Only legal can edit this document.')
  })
})

// The request page's pane follows the same rules, tested without drawing the page (it reads too many
// records to draw here; vitest.config.ts draws no page): documentPane.test.ts (which file, when the
// words are read, when selecting starts a comment, and the stored text in both settings),
// editorParts.test.ts (the editor draws in the same render once loaded).

describe('the switch itself', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  const read = async () => (await vi.importActual<typeof import('./documentEditing')>('./documentEditing')).DOCUMENT_EDITING

  it('is off when the build leaves VITE_DOCUMENT_EDITING unset, or sets anything but 1', async () => {
    for (const value of [undefined, '', '0', 'true']) {
      vi.unstubAllEnvs()
      if (value !== undefined) vi.stubEnv('VITE_DOCUMENT_EDITING', value)
      else vi.stubEnv('VITE_DOCUMENT_EDITING', undefined as unknown as string)
      vi.resetModules()
      expect(await read()).toBe(false)
    }
  })

  it('is on when the build sets VITE_DOCUMENT_EDITING=1', async () => {
    vi.stubEnv('VITE_DOCUMENT_EDITING', '1')
    vi.resetModules()
    expect(await read()).toBe(true)
  })
})
