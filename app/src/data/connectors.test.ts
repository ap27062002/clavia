import { describe, expect, it } from 'vitest'
import { CONNECTORS, organizationState, personState } from './connectors'

const read = (answer?: object, over: Partial<{ loading: boolean; failed: boolean }> = {}) => ({
  loading: false,
  failed: false,
  answer,
  ...over,
})

describe('Settings › Connectors (dec.2026-11-16.connector-levels)', () => {
  it('lists Outlook, SharePoint and DocuSign: Outlook the person’s own, SharePoint and DocuSign the organization’s', () => {
    expect(CONNECTORS.map((c) => c.name)).toEqual(['Outlook', 'SharePoint', 'DocuSign'])
    expect(CONNECTORS.map((c) => c.level)).toEqual(['person', 'organization', 'organization'])
  })

  it('an organization connection the automation says is active is connected', () => {
    const answer = { success: true, docusign: true, sharepoint: false }
    expect(organizationState('docusign', read(answer))).toBe('connected')
    expect(organizationState('sharepoint', read(answer))).toBe('ask-admin')
    expect(organizationState('sharepoint', read({ success: true, sharepoint: true }))).toBe('connected')
  })

  it('an organization connection with no yes is never drawn as connected', () => {
    expect(organizationState('sharepoint', read({ success: true }))).toBe('ask-admin')
    expect(organizationState('docusign', read({ success: false, docusign: true }))).toBe('failed')
    expect(organizationState('docusign', read(undefined))).toBe('failed')
    expect(organizationState('sharepoint', read(undefined, { failed: true }))).toBe('failed')
  })

  it('shows checking while the state is read', () => {
    expect(organizationState('sharepoint', read(undefined, { loading: true }))).toBe('loading')
    expect(personState('loading')).toBe('loading')
  })

  it('offers Connect for Outlook only when the lookup found none of the person’s own', () => {
    expect(personState('found')).toBe('connected')
    expect(personState('none')).toBe('connect')
    expect(personState('failed')).toBe('failed')
  })
})
