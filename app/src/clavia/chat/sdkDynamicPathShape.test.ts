import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// LB-1635. The SDK reads a block's dynamic paths (`dP`) as `{ p: '<path>' }` objects. Its copilot
// message text block wrote one as a bare string, so the path read as `undefined` and every message
// drawn in New Chat logged "Dynamic property not found at a path" and "Dynamic path value is not a
// string", and its `data-copilot-mobile` binding never resolved.
// patches/sdk2/@unifyapps%2Fapp-builder-sdk@0.10.3.patch writes it as `{ p }`. This reads the installed
// SDK, so it fails when the patch did not apply or a new SDK brings a bare string back.

const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')

describe('the SDK writes every block dynamic path as { p } (LB-1635)', () => {
  const sources = readdirSync(dist)
    .filter((name) => name.endsWith('.js'))
    .map((name) => ({ name, source: readFileSync(join(dist, name), 'utf8') }))

  it('the copilot message text block names its data-copilot-mobile path as { p }', () => {
    const hits = sources.filter(({ source }) => source.includes('{ p: "additional.htmlAttributes[0].value" }'))
    expect(hits.map(({ name }) => name)).not.toHaveLength(0)
  })

  it('no block lists a dynamic path as a bare string', () => {
    const bare = sources.filter(({ source }) => /\.DynamicPaths\]:\s*\[\s*["'`]/.test(source)).map(({ name }) => name)
    expect(bare).toEqual([])
  })
})
