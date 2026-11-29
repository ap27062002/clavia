// The row ⋯ Download says "Downloading <name>.docx" in the message area, as every Download does
// (legal-template.download.r.a-docx-with-placeholders-in-the-style).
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
    // the list's row menu goes through the same call, never saveFile on its own
    expect(listSource).toMatch(/label: 'Download'[^\n]*downloadAndSay\(t\.id\)/)
    expect(listSource).not.toMatch(/\bsaveFile\b/)
  })
})
