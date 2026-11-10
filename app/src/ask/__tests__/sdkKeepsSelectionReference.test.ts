import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// LB-534. The Word selection rides on the user message as `additional.reference`. While the agent
// replies, the server updates that message with an `additional` that has no `reference`; SDK 0.9.0
// replaced the local `additional` with it, so the selection chip above the message went away.
// patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch makes the update keep what it leaves out, as the
// SDK's own source does from 0.10.0 (unify-apps/www #34394). This reads the installed SDK, so it
// fails when the patch did not apply or a new SDK brings the old merge back.

const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')
const MARKER = "Explicitly re-assign tempMessageId after spreading the backend's 'additional' object."

function userMessageMerge(): string {
  for (const file of readdirSync(dist).filter((name) => name.endsWith('.js'))) {
    const source = readFileSync(join(dist, file), 'utf8')
    const at = source.indexOf(MARKER)
    if (at !== -1) return source.slice(Math.max(0, at - 800), at)
  }
  throw new Error('the SDK no longer has the user-message merge this test reads')
}

describe('the SDK keeps the selection reference when the server updates the user message', () => {
  it('spreads the server copy over the local one instead of replacing it', () => {
    const merge = userMessageMerge()
    expect(merge).toMatch(/\.\.\.(\w+) \? \{ \.\.\.(\w+)\.additional, parentMessageId: \w+, \.\.\.\1 \} : \2\.additional,/)
    expect(merge).not.toMatch(/\.\.\.\w+ \?\? \w+\.additional,/)
  })
})
