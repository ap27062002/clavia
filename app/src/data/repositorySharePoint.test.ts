import { describe, expect, it, vi } from 'vitest'
import { acceptedMetas, downloadAccepted, pickRepositoryFiles, type RepositoryPickDeps } from './repositorySharePoint'
import type { PickedFileMetadata, PickedItem } from './sharePoint'

const item = (id: string, name = `${id}.pdf`): PickedItem => ({
  id,
  name,
  parentReference: { driveId: 'drive-1' },
  '@sharePoint.endpoint': 'https://contoso.sharepoint.com',
})

const meta = (name: string): PickedFileMetadata => ({
  name,
  size: 10,
  downloadUrl: `https://download/${name}`,
  mimeType: 'application/pdf',
  lastModified: 0,
})

describe('legal-repository-import.add-from-connection', () => {
  describe('acceptedMetas', () => {
    it('takes a picked PDF, DOC or DOCX file (add-from-connection.r.confirm-copies-each-accepted-file-in)', async () => {
      const fetchItem = vi.fn().mockResolvedValue({ kind: 'file', meta: meta('Kestrel MSA.pdf') })
      const { metas, skipped } = await acceptedMetas([item('a')], 'token', new AbortController().signal, { fetchItem, fetchChildren: vi.fn() })
      expect(metas.map((m) => m.name)).toEqual(['Kestrel MSA.pdf'])
      expect(skipped).toBe(0)
    })

    it('skips a picked file of another type (add-from-connection.r.what-a-folders-other-files-show)', async () => {
      const fetchItem = vi.fn().mockResolvedValue({ kind: 'file', meta: meta('Rates.xlsx') })
      const { metas, skipped } = await acceptedMetas([item('a')], 'token', new AbortController().signal, { fetchItem, fetchChildren: vi.fn() })
      expect(metas).toEqual([])
      expect(skipped).toBe(1)
    })

    it('opens a folder one level in, taking only its PDF, DOC and DOCX children (x.a-folder-of-three)', async () => {
      // "Kestrel" holds two accepted docs, Rates.xlsx and a folder "Old" — a nested folder is
      // never entered, so it and Rates.xlsx are both counted apart
      const fetchItem = vi.fn().mockResolvedValue({ kind: 'folder' })
      const fetchChildren = vi.fn().mockResolvedValue([
        { name: 'Kestrel MSA.pdf', size: 1, file: {}, '@content.downloadUrl': 'u1', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
        { name: 'Kestrel DPA.docx', size: 1, file: {}, '@content.downloadUrl': 'u2', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
        { name: 'Rates.xlsx', size: 1, file: {}, '@content.downloadUrl': 'u3', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
        { name: 'Old', folder: {} },
      ])
      const { metas, skipped } = await acceptedMetas([item('folder-1', 'Kestrel')], 'token', new AbortController().signal, { fetchItem, fetchChildren })
      expect(metas.map((m) => m.name).sort()).toEqual(['Kestrel DPA.docx', 'Kestrel MSA.pdf'])
      expect(skipped).toBe(2)
      expect(fetchChildren).toHaveBeenCalledTimes(1)
    })

    it('counts an item it could not read at all apart, and goes on with the rest', async () => {
      const fetchItem = vi.fn().mockRejectedValueOnce(new Error('boom')).mockResolvedValueOnce({ kind: 'file', meta: meta('Lease.pdf') })
      const { metas, skipped } = await acceptedMetas([item('a'), item('b')], 'token', new AbortController().signal, { fetchItem, fetchChildren: vi.fn() })
      expect(metas.map((m) => m.name)).toEqual(['Lease.pdf'])
      expect(skipped).toBe(1)
    })
  })

  describe('downloadAccepted / pickRepositoryFiles', () => {
    it('names a file apart that cannot be copied in, and goes on with the others (add-from-connection.r.a-file-that-cannot-be-copied, x.a-file-removed-in-sharepoint)', async () => {
      const metas = [meta('Lease.pdf'), meta('Kestrel MSA.pdf')]
      const download = vi.fn().mockRejectedValueOnce(new Error('gone')).mockResolvedValueOnce(new File(['x'], 'Kestrel MSA.pdf'))
      const { files, failed } = await downloadAccepted(metas, new AbortController().signal, download)
      expect(files.map((f) => f.name)).toEqual(['Kestrel MSA.pdf'])
      expect(failed).toEqual(['Lease.pdf'])
    })

    it('end to end: a folder of three, one of the two taken files fails to copy in', async () => {
      const deps: RepositoryPickDeps = {
        fetchItem: vi.fn().mockResolvedValue({ kind: 'folder' }),
        fetchChildren: vi.fn().mockResolvedValue([
          { name: 'Kestrel MSA.pdf', size: 1, file: {}, '@content.downloadUrl': 'u1', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
          { name: 'Kestrel DPA.docx', size: 1, file: {}, '@content.downloadUrl': 'u2', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
          { name: 'Rates.xlsx', size: 1, file: {}, '@content.downloadUrl': 'u3', lastModifiedDateTime: '2026-01-01T00:00:00Z' },
        ]),
        download: vi.fn((m: PickedFileMetadata) => (m.name === 'Kestrel MSA.pdf' ? Promise.reject(new Error('gone')) : Promise.resolve(new File(['x'], m.name)))),
      }
      const result = await pickRepositoryFiles([item('folder-1', 'Kestrel')], 'token', new AbortController().signal, deps)
      expect(result.files.map((f) => f.name)).toEqual(['Kestrel DPA.docx'])
      expect(result.failed).toEqual(['Kestrel MSA.pdf'])
      expect(result.skipped).toBe(1)
    })

    it('nothing accepted: no download is attempted', async () => {
      const download = vi.fn()
      const result = await pickRepositoryFiles([item('a', 'Rates.xlsx')], 'token', new AbortController().signal, {
        fetchItem: vi.fn().mockResolvedValue({ kind: 'file', meta: meta('Rates.xlsx') }),
        fetchChildren: vi.fn(),
        download,
      })
      expect(result).toEqual({ files: [], skipped: 1, failed: [] })
      expect(download).not.toHaveBeenCalled()
    })
  })
})
