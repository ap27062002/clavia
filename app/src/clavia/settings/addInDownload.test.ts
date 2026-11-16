import { afterEach, describe, expect, it, vi } from 'vitest'
import { ADD_IN_FILE_NAME, ADD_IN_TEXT, addInAppUrl, canMakeAddInFile, downloadAddInFile } from './addInDownload'

type FakeLink = { href: string; download: string; click: () => void; remove: () => void }

function fakeBrowser() {
  const links: FakeLink[] = []
  const blobs: Blob[] = []
  vi.stubGlobal('document', {
    createElement: () => {
      const a: FakeLink = { href: '', download: '', click: vi.fn(), remove: vi.fn() }
      links.push(a)
      return a
    },
    body: { appendChild: vi.fn() },
  })
  vi.spyOn(URL, 'createObjectURL').mockImplementation((b) => {
    blobs.push(b as Blob)
    return 'blob:add-in'
  })
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
  return { links, blobs }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Download on the Add-In card (office-add-in.download-file)', () => {
  it('builds the address from the origin and the base path', () => {
    expect(addInAppUrl('https://legal.example.com', '')).toBe('https://legal.example.com')
    expect(addInAppUrl('https://qa.unifyapps.com', '/c/app-7d0745e1e831')).toBe('https://qa.unifyapps.com/c/app-7d0745e1e831')
  })

  it('the button reads Download', () => {
    expect(ADD_IN_TEXT.download).toBe('Download')
  })

  it('saves one clavia-word-add-in.xml made for the app it was pressed in', async () => {
    const { links, blobs } = fakeBrowser()
    expect(downloadAddInFile('https://qa.unifyapps.com/c/app-7d0745e1e831')).toBe(true)
    expect(links).toHaveLength(1)
    expect(links[0].download).toBe(ADD_IN_FILE_NAME)
    expect(ADD_IN_FILE_NAME).toBe('clavia-word-add-in.xml')
    expect(links[0].href).toBe('blob:add-in')
    expect(links[0].click).toHaveBeenCalledOnce()
    expect(links[0].remove).toHaveBeenCalledOnce()
    expect(blobs[0].type).toBe('application/xml')
    const xml = await blobs[0].text()
    expect(xml).toContain('<SourceLocation DefaultValue="https://qa.unifyapps.com/c/app-7d0745e1e831/word"/>')
  })

  it('off https it saves nothing, and the card says why', () => {
    const { links } = fakeBrowser()
    expect(canMakeAddInFile('http://localhost:5173')).toBe(false)
    expect(downloadAddInFile('http://localhost:5173')).toBe(false)
    expect(links).toHaveLength(0)
    expect(URL.createObjectURL).not.toHaveBeenCalled()
    expect(ADD_IN_TEXT.notHttps).toBe('The add-in file can only be made from the deployed app.')
    expect(canMakeAddInFile('https://legal.example.com')).toBe(true)
  })
})
