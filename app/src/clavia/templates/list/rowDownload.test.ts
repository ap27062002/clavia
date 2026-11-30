// Download says "Downloading <name>.docx" in the message area, as every Download does
// (legal-template.download.r.a-docx-with-placeholders-in-the-style). LB-1552 wires its server call (Legal Template |
// Word), so the row ⋯ draws it again, on every row (legal-template.download.r.who-may).
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import listSource from '@/clavia/templates/list/TemplatesListScreen.tsx?raw'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))
vi.mock('@/clavia/templates/api/word', async (real) => ({ ...(await real<typeof import('@/clavia/templates/api/word')>()), saveFile: vi.fn() }))

beforeEach(() => {
  setLatency(0)
  useTemplateStore.getState().reset()
})

describe('row ⋯ Download (legal-template.download.r.a-docx-with-placeholders-in-the-style)', () => {
  it('legal-template.download.r.a-docx-with-placeholders-in-the-style: the row Download saves "<name>.docx" and says "Downloading <name>.docx"', async () => {
    const { toast } = await import('sonner')
    const { saveFile } = await import('@/clavia/templates/api/word')
    const { downloadAndSay } = await import('@/clavia/templates/page/word/downloadEntry')
    expect(await downloadAndSay('mutual-nda')).toBe(true)
    expect(vi.mocked(saveFile)).toHaveBeenCalledWith(expect.any(Blob), 'Mutual NDA.docx')
    expect(vi.mocked(toast)).toHaveBeenCalledWith('Downloading Mutual NDA.docx', { closeButton: true })
    // the list never saves a file on its own: its Download goes through downloadAndSay, by the row's id and key, with
    // its name for "Preparing <name>…" (downloadAndSay holds one download per template at a time)
    expect(listSource).toMatch(/label: 'Download', icon: 'download', run: \(\) => void downloadAndSay\(r\.id, r\.key, r\.name\)/)
    expect(listSource).not.toMatch(/\bsaveFile\b/)
  })

  it('LB-1552 legal-template.download.r.who-may: every row the server lists offers Download, in any status, whatever its rights', async () => {
    const { rowMay } = await import('@/clavia/templates/list/listRead')
    const none = { seeDraft: false, change: false, manage: false, comment: false, readOnly: true, clone: false, share: false }
    expect(rowMay.download({ rights: none })).toBe(true)
    // screen.templates-list.row-download: after Clone, before the divider and Archive/Restore/Delete
    const menu = listSource.slice(listSource.indexOf('const rowMenu'), listSource.indexOf('return manage.length'))
    expect(menu.indexOf("label: 'Clone'")).toBeLessThan(menu.indexOf("label: 'Download'"))
    expect(menu.indexOf("label: 'Download'")).toBeLessThan(menu.indexOf("label: 'Archive'"))
  })
})
