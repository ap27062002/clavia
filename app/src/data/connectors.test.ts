import { describe, expect, it } from 'vitest'
import { CONNECTORS, organizationState, sharePointState } from './connectors'

const read = (answer?: object, over: Partial<{ loading: boolean; failed: boolean }> = {}) => ({
  loading: false,
  failed: false,
  answer,
  ...over,
})

describe('Settings › Connectors', () => {
  it('lists Outlook, SharePoint and DocuSign, and no Microsoft SharePoint Graph', () => {
    expect(CONNECTORS.map((c) => c.name)).toEqual(['Outlook', 'SharePoint', 'DocuSign'])
    expect(CONNECTORS.map((c) => c.level)).toEqual(['organization', 'person', 'organization'])
  })

  it('an organization connection the automation says is active is connected', () => {
    const answer = { success: true, docusign: true, outlook: false }
    expect(organizationState('docusign', read(answer))).toBe('connected')
    expect(organizationState('outlook', read(answer))).toBe('ask-admin')
  })

  it('an organization connection with no yes is never drawn as connected', () => {
    expect(organizationState('docusign', read({ success: true }))).toBe('ask-admin')
    expect(organizationState('docusign', read({ success: false, docusign: true }))).toBe('failed')
    expect(organizationState('docusign', read(undefined))).toBe('failed')
    expect(organizationState('docusign', read(undefined, { failed: true }))).toBe('failed')
  })

  it('shows checking while the status is read', () => {
    expect(organizationState('outlook', read(undefined, { loading: true }))).toBe('loading')
    expect(sharePointState({ loading: true, connection: 'none' })).toBe('loading')
  })

  it('offers Connect for SharePoint only when the lookup found none of the person’s own', () => {
    expect(sharePointState({ loading: false, connection: 'found' })).toBe('connected')
    expect(sharePointState({ loading: false, connection: 'none' })).toBe('connect')
    expect(sharePointState({ loading: false, connection: 'failed' })).toBe('failed')
  })
})
