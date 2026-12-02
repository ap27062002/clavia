import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// LB-633. A playbook Clavia builds in a chat is ours, beside the chat with its Publish; the copilot's
// own canvas on the agent's copy is closed as it opens (ImportAgentPlaybook), and clavia.css keeps
// it from being drawn until then. The copilot block has a closeCanvas method, but useCopilotActions
// did not hand it out: patches/sdk2/@unifyapps%2Fapp-builder-sdk@0.10.3.patch adds it. Without it the
// canvas stays hidden but open, a blank strip beside the chat. This fails when the patch did not
// apply or a new SDK drops the action.

const dist = join(__dirname, '../../../node_modules/@unifyapps/app-builder-sdk/dist')

describe('useCopilotActions().closeCanvas', () => {
  it('is handed out by the installed SDK', () => {
    const js = readFileSync(join(dist, 'copilot.js'), 'utf8')
    expect(js).toMatch(/closeCanvas: \(\) => \w+\.current\?\.closeCanvas\?\.\(\)/)
  })

  it('is typed, so a call to it compiles', () => {
    const dts = readFileSync(join(dist, 'copilot.d.ts'), 'utf8')
    expect(dts).toMatch(/interface CopilotActions \{[\s\S]*closeCanvas: \(\) => void;[\s\S]*?\n\}/)
  })
})
