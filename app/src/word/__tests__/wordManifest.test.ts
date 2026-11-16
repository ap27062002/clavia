import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { ADDIN_ID, buildWordManifest, NOT_A_URL, NOT_HTTPS, VERSION } from '../wordManifest.js'

const xmlOf = (url: string) => {
  const made = buildWordManifest(url)
  if (!made.ok) throw new Error(made.reason)
  return made.xml
}

describe('the Word add-in manifest (office-add-in.download-file)', () => {
  it('points the pane at /word of an app at its own domain', () => {
    const xml = xmlOf('https://legal.example.com')
    expect(xml).toContain('<SourceLocation DefaultValue="https://legal.example.com/word"/>')
    expect(xml).toContain('<bt:Url id="LegalBrain.PaneUrl" DefaultValue="https://legal.example.com/word"/>')
    expect(xml).toContain('<AppDomain>https://legal.example.com</AppDomain>')
    expect(xml).toContain(`<Id>${ADDIN_ID}</Id>`)
    expect(xml).toContain(`<Version>${VERSION}</Version>`)
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<OfficeApp')).toBe(true)
  })

  it('keeps the base path of a path-hosted app, and drops a trailing slash', () => {
    for (const url of ['https://qa.unifyapps.com/c/app-7d0745e1e831', 'https://qa.unifyapps.com/c/app-7d0745e1e831/']) {
      const xml = xmlOf(url)
      expect(xml).toContain('<SourceLocation DefaultValue="https://qa.unifyapps.com/c/app-7d0745e1e831/word"/>')
      // the domain list names the origin only, never the path
      expect(xml).toContain('<AppDomain>https://qa.unifyapps.com</AppDomain>')
    }
  })

  it('escapes what XML cannot hold as it is', () => {
    const xml = xmlOf('https://legal.example.com/a&b"c')
    expect(xml).toContain('DefaultValue="https://legal.example.com/a&amp;b%22c/word"')
    expect(xml).not.toContain('a&b')
  })

  it('refuses an address that is not https, as Office loads add-ins over https only', () => {
    expect(buildWordManifest('http://localhost:5173')).toEqual({ ok: false, reason: NOT_HTTPS })
    expect(buildWordManifest('http://legal.example.com/c/app-1')).toEqual({ ok: false, reason: NOT_HTTPS })
    expect(buildWordManifest('not a url')).toEqual({ ok: false, reason: NOT_A_URL })
  })

  it('is the one copy: scripts/word-manifest.mjs prints exactly what the app downloads', () => {
    const script = path.resolve(__dirname, '../../../scripts/word-manifest.mjs')
    for (const url of ['https://legal.example.com', 'https://qa.unifyapps.com/c/app-7d0745e1e831']) {
      const run = spawnSync(process.execPath, [script, url], { encoding: 'utf8' })
      expect(run.status).toBe(0)
      expect(run.stdout).toBe(xmlOf(url))
    }
    const refused = spawnSync(process.execPath, [script, 'http://localhost:5173'], { encoding: 'utf8' })
    expect(refused.status).toBe(1)
    expect(refused.stderr).toContain('Office loads add-ins over https only')
  })
})
