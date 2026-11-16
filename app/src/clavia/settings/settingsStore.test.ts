import { beforeEach, describe, expect, it } from 'vitest'
import { SETTINGS_TABS, useSettingsModal } from './settingsStore'

describe('the settings modal (LB-780)', () => {
  beforeEach(() => useSettingsModal.getState().close())

  it('has the four tabs in the order the side nav shows them', () => {
    expect(SETTINGS_TABS).toEqual(['general', 'connectors', 'skills', 'get-app'])
  })

  it('is closed until it is opened', () => {
    expect(useSettingsModal.getState().tab).toBeNull()
  })

  it('opens on General when no tab is named', () => {
    useSettingsModal.getState().open()
    expect(useSettingsModal.getState().tab).toBe('general')
  })

  it('switches to the tab picked, and closes', () => {
    useSettingsModal.getState().open('skills')
    expect(useSettingsModal.getState().tab).toBe('skills')
    useSettingsModal.getState().close()
    expect(useSettingsModal.getState().tab).toBeNull()
  })
})

describe('Connect SharePoint elsewhere opens Settings on its row (dec.2026-11-16.connector-levels)', () => {
  beforeEach(() => useSettingsModal.getState().close())

  it('opens Connectors pointing at SharePoint, and forgets the row on close or on another tab', () => {
    useSettingsModal.getState().open('connectors', 'sharepoint')
    expect(useSettingsModal.getState()).toMatchObject({ tab: 'connectors', row: 'sharepoint' })
    useSettingsModal.getState().open('skills')
    expect(useSettingsModal.getState().row).toBeNull()
    useSettingsModal.getState().open('connectors', 'sharepoint')
    useSettingsModal.getState().close()
    expect(useSettingsModal.getState()).toMatchObject({ tab: null, row: null })
  })
})
