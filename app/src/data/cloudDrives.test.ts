import { describe, expect, it } from 'vitest'
import {
  CLOUD_TEXT,
  cloudErrorWords,
  cloudFailure,
  cloudRowState,
  CLOUD_CONNECTOR,
  copyFailureToast,
  copyInputOf,
  joinCloudPages,
  toCloudRow,
  toCloudRows,
} from './cloudDrives'
import { storedChip, toAttachment } from './composerAttachments'

describe('toCloudRow', () => {
  it('maps a listed file to a row with grey type words and the day', () => {
    expect(
      toCloudRow({ id: 'f1', name: 'Acme MSA.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', modifiedAt: '2026-11-12T10:00:00Z', isFolder: false, size: 100 }),
    ).toMatchObject({ id: 'f1', name: 'Acme MSA.docx', isFolder: false, typeText: 'Microsoft Word', modified: '12 Nov 2026' })
  })
  it('calls a folder a folder and keeps OneDrive’s driveId and Drive’s export type', () => {
    expect(toCloudRow({ id: 'd', name: 'Deals', isFolder: true, driveId: 'drv' })).toMatchObject({ isFolder: true, typeText: 'Folder', driveId: 'drv', modified: '—' })
    expect(toCloudRow({ id: 'g', name: 'Notes.pdf', mimeType: 'application/pdf', exportMimeType: 'application/pdf' })).toMatchObject({ typeText: 'PDF', exportMimeType: 'application/pdf' })
  })
  it('drops a row with no id and names an unnamed one', () => {
    expect(toCloudRow({ name: 'x' })).toBeNull()
    expect(toCloudRow({ id: 'a', name: '  ' })!.name).toBe('Untitled')
    expect(toCloudRow({ id: 'a', name: 'README' })!.typeText).toBe('File')
  })
})

describe('toCloudRows and joinCloudPages', () => {
  it('puts folders first, each kind in the order given', () => {
    const rows = toCloudRows([
      { id: '1', name: 'b.pdf' },
      { id: '2', name: 'F1', isFolder: true },
      { id: '3', name: 'a.pdf' },
      { id: '4', name: 'F2', isFolder: true },
    ])
    expect(rows.map((r) => r.id)).toEqual(['2', '4', '1', '3'])
  })
  it('keeps a row once when the next page repeats it', () => {
    const a = toCloudRows([{ id: '1', name: 'a' }, { id: '2', name: 'b' }])
    const b = toCloudRows([{ id: '2', name: 'b' }, { id: '3', name: 'c' }])
    expect(joinCloudPages(a, b).map((r) => r.id)).toEqual(['1', '2', '3'])
  })
})

describe('copyInputOf', () => {
  it('sends the id and name, and driveId / exportMimeType only when the row has them', () => {
    expect(copyInputOf(toCloudRow({ id: 'x', name: 'a.pdf' })!)).toEqual({ id: 'x', name: 'a.pdf' })
    expect(copyInputOf(toCloudRow({ id: 'x', name: 'a.docx', driveId: 'd', exportMimeType: 'e' })!)).toEqual({ id: 'x', name: 'a.docx', driveId: 'd', exportMimeType: 'e' })
  })
})

describe('cloudErrorWords', () => {
  it('says each known code in plain words', () => {
    expect(cloudErrorWords('TOO_LARGE', 'gdrive')).toBe('It is larger than 50 MB.')
    expect(cloudErrorWords('EXPORT_TOO_LARGE', 'gdrive')).toMatch(/too large|this large/)
    expect(cloudErrorWords('CONNECTION_NOT_FOUND', 'dropbox')).toBe('Dropbox is not connected.')
    expect(cloudErrorWords('RECONNECT_NEEDED', 'microsoft_onedrive')).toBe('OneDrive needs to be signed in again.')
    expect(cloudErrorWords('NOT_FOUND', 'gdrive')).toMatch(/not found/)
  })
  it('falls back to the automation’s words, then to a sentence naming the service', () => {
    expect(cloudErrorWords('WEIRD', 'gdrive', 'Something odd')).toBe('Something odd')
    expect(cloudErrorWords(undefined, 'gdrive')).toBe('Google Drive returned an error.')
  })
  it('reads the code off a thrown refusal', () => {
    const thrown = Object.assign(new Error('File is larger than the allowed size'), { result: { success: false, errorCode: 'TOO_LARGE' } })
    expect(cloudFailure(thrown, 'gdrive', 'x')).toEqual({ code: 'TOO_LARGE', words: 'It is larger than 50 MB.' })
    expect(cloudFailure(new Error('boom'), 'gdrive', 'fallback').words).toBe('boom')
  })
})

describe('copyFailureToast', () => {
  it('names one file, counts several, and keeps a shared reason', () => {
    expect(copyFailureToast([])).toBe('')
    expect(copyFailureToast([{ name: 'a.pdf', words: 'It is larger than 50 MB.' }])).toBe('a.pdf could not be added. It is larger than 50 MB.')
    expect(copyFailureToast([{ name: 'a', words: 'w' }, { name: 'b', words: 'w' }])).toBe('2 files could not be added. w')
    expect(copyFailureToast([{ name: 'a', words: 'w' }, { name: 'b', words: 'v' }])).toBe('2 files could not be added.')
  })
})

describe('cloudRowState, from the organization status (dec.2026-12-01.the-drives-are-the-organizations-connections)', () => {
  const read = (answer?: object, over: Partial<{ loading: boolean; failed: boolean }> = {}) => ({ loading: false, failed: false, answer, ...over })
  it('reads loading, a failed or refused read, connected and not connected', () => {
    expect(cloudRowState('gdrive', read(undefined, { loading: true }))).toBe('loading')
    expect(cloudRowState('gdrive', read(undefined))).toBe('loading')
    expect(cloudRowState('gdrive', read(undefined, { failed: true }))).toBe('unavailable')
    expect(cloudRowState('gdrive', read({ success: false, googleDrive: true }))).toBe('unavailable')
    expect(cloudRowState('gdrive', read({ success: true, googleDrive: true }))).toBe('add')
    expect(cloudRowState('gdrive', read({ success: true, googleDrive: false }))).toBe('connect')
  })
  it('each drive reads its own key, and only a true connects it', () => {
    const answer = { success: true, sharepoint: true, googleDrive: false, oneDrive: true }
    expect(cloudRowState('microsoft_onedrive', read(answer))).toBe('add')
    expect(cloudRowState('gdrive', read(answer))).toBe('connect')
    // an answer that says nothing of Dropbox is never connected
    expect(cloudRowState('dropbox', read(answer))).toBe('connect')
  })
  it('names each drive’s row in Settings › Connectors', () => {
    expect(CLOUD_CONNECTOR).toEqual({ gdrive: 'googleDrive', microsoft_onedrive: 'oneDrive', dropbox: 'dropbox' })
  })
})

describe('CLOUD_TEXT', () => {
  it('names the count on the confirm and in the foot', () => {
    expect(CLOUD_TEXT.confirm(0)).toBe('Add to chat')
    expect(CLOUD_TEXT.confirm(1)).toBe('Add to chat')
    expect(CLOUD_TEXT.confirm(3)).toBe('Add 3 to chat')
    expect(CLOUD_TEXT.count(1, false)).toBe('1 item')
    expect(CLOUD_TEXT.count(30, true)).toBe('30+ items')
  })
  it('the foot says what is picked once anything is, else how many items, never both', () => {
    expect(CLOUD_TEXT.foot(0, 6, false)).toBe('6 items')
    expect(CLOUD_TEXT.foot(0, 30, true)).toBe('30+ items')
    expect(CLOUD_TEXT.foot(2, 6, false)).toBe('2 selected')
  })
  it('the add toast says the files were attached', () => {
    expect(CLOUD_TEXT.added(3)).toBe('3 files attached')
  })
})

describe('storedChip', () => {
  it('makes a stored copy a finished upload that sends as CLOUD_STORAGE with its key', () => {
    const chip = storedChip('c1', { name: 'Acme.pdf', link: '/api/file/download/x', source: 'tenant/x/Acme.pdf', sourceType: 'CLOUD_STORAGE', mimeType: 'application/pdf', size: 98368, fileType: 'pdf' }, 'fallback.pdf')
    expect(chip).toMatchObject({ id: 'c1', name: 'Acme.pdf', status: 'success', url: '/api/file/download/x', key: 'tenant/x/Acme.pdf', size: 98368, type: 'application/pdf' })
    expect(toAttachment(chip)).toMatchObject({ source: 'tenant/x/Acme.pdf', sourceType: 'CLOUD_STORAGE', fileType: 'pdf', url: '/api/file/download/x' })
  })
  it('keeps the picked name when the copy names none', () => {
    expect(storedChip('c', { link: '/l' }, 'Picked.docx').name).toBe('Picked.docx')
  })
})
