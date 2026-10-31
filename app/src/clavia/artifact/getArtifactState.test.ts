// Which viewer each chat artifact gets: the one decision getArtifactState owns.
import { describe, expect, it } from 'vitest'
import { getArtifactRemountKey, getArtifactState } from '@/clavia/artifact/getArtifactState'

describe('getArtifactState', () => {
  it('opens a playbook in the playbook viewer, by its key', () => {
    expect(getArtifactState({ kind: 'playbook', href: '/playbooks/playbook-abc' })).toEqual({ type: 'Playbook', props: { entityId: 'playbook-abc' } })
  })

  it('opens a request draft in the request viewer', () => {
    expect(getArtifactState({ kind: 'request', href: '/chat/rq-ses-d1' })).toEqual({ type: 'RequestDraft', props: { draftId: 'd1' } })
  })

  it('leaves to its page what no viewer shows', () => {
    expect(getArtifactState({ kind: 'contract', href: '/contracts/c1' })).toBeUndefined()
    expect(getArtifactState({ kind: 'playbook', href: '/somewhere-else' })).toBeUndefined()
  })
})

describe('getArtifactRemountKey', () => {
  it('differs per artifact, so another one starts its viewer fresh', () => {
    const a = getArtifactState({ kind: 'playbook', href: '/playbooks/a' })!
    const b = getArtifactState({ kind: 'playbook', href: '/playbooks/b' })!
    expect(getArtifactRemountKey(a)).not.toBe(getArtifactRemountKey(b))
  })
})
