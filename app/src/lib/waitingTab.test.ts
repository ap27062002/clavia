import { describe, expect, it } from 'vitest'
import { waitingPath } from './waitingTab'

describe('waitingPath (LB-863): the waiting tab opens on its request, under the app mount path', () => {
  it('sits at the domain root, under a path-hosted mount, and in a relative build', () => {
    expect(waitingPath('docusign', 'RQ-2088', '/')).toBe('/intake/RQ-2088/docusign')
    expect(waitingPath('word', 'RQ-2088', '/c/app-1/')).toBe('/c/app-1/intake/RQ-2088/word')
    expect(waitingPath('outlook', 'RQ-2088', './')).toBe('/intake/RQ-2088/outlook')
  })
})
