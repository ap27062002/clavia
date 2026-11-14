import { beforeEach, describe, expect, it } from 'vitest'
import { SETTINGS_TABS, useSettingsModal } from './settingsStore'

describe('the settings modal (LB-780)', () => {
  beforeEach(() => useSettingsModal.getState().close())

  it('has the six tabs in the order the side nav shows them', () => {
    expect(SETTINGS_TABS).toEqual(['general', 'usage', 'memory', 'connectors', 'skills', 'get-app'])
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
