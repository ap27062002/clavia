// Settings › Templates (legal-intake-settings.set-template-edit-mode): what the choice shows, from the server's reads.
import { describe, expect, it } from 'vitest'
import { CONNECTOR_TEXT } from '@/data/connectors'
import { CONNECT_SHAREPOINT_FIRST, NOT_SAVED, editModeView, failedWords, picksSave, storedEditMode } from './editModeView'

describe('storedEditMode (legal-intake-settings.f.template-edit-mode)', () => {
  it('reads only word or clavia; anything else is not set', () => {
    expect(storedEditMode({ templateEditMode: 'word' })).toBe('word')
    expect(storedEditMode({ templateEditMode: 'clavia' })).toBe('clavia')
    for (const v of [undefined, null, '', 'Word', 1, {}]) expect(storedEditMode({ templateEditMode: v })).toBe('')
    expect(storedEditMode(undefined)).toBe('')
  })
})

describe('editModeView', () => {
  it('r.the-mode-before-anyone-sets-it: no mode set shows Edit in Clavia picked', () => {
    expect(editModeView({ stored: '', admin: true, sharePoint: 'connected', saving: null }).picked).toBe('clavia')
  })

  it('r.a-legal-admin-picks-the-mode: a Legal Admin with SharePoint may pick either; the row’s mode is picked', () => {
    const v = editModeView({ stored: 'word', admin: true, sharePoint: 'connected', saving: null })
    expect(v).toEqual({ picked: 'word', off: { word: false, clavia: false } })
  })

  it('r.only-a-legal-admin: anyone else sees the mode set, both greyed', () => {
    const v = editModeView({ stored: 'word', admin: false, sharePoint: 'connected', saving: null })
    expect(v.picked).toBe('word')
    expect(v.off).toEqual({ word: true, clavia: true })
  })

  it('r.word-mode-needs-sharepoint: not connected greys Edit in Word with "Connect SharePoint first"', () => {
    const v = editModeView({ stored: 'clavia', admin: true, sharePoint: 'ask-admin', saving: null })
    expect(v.off).toEqual({ word: true, clavia: false })
    expect(v.wordTitle).toBe(CONNECT_SHAREPOINT_FIRST)
    expect(v.sharePointLine).toEqual({ text: CONNECT_SHAREPOINT_FIRST, failed: false })
  })

  it('dec.2026-11-30: a Word mode already set stays picked while the connection is down', () => {
    const v = editModeView({ stored: 'word', admin: true, sharePoint: 'ask-admin', saving: null })
    expect(v.picked).toBe('word')
    expect(v.off.clavia).toBe(false)
  })

  it('a SharePoint check still running or failed never lets Word be picked; a failed one says so in Connectors’ words', () => {
    expect(editModeView({ stored: 'clavia', admin: true, sharePoint: 'loading', saving: null })).toEqual({ picked: 'clavia', off: { word: true, clavia: false } })
    const failed = editModeView({ stored: 'clavia', admin: true, sharePoint: 'failed', saving: null })
    expect(failed.off.word).toBe(true)
    expect(failed.wordTitle).toBeUndefined()
    expect(failed.sharePointLine).toEqual({ text: CONNECTOR_TEXT.failed, failed: true })
  })

  it('while a pick saves it shows picked and both are greyed', () => {
    expect(editModeView({ stored: 'clavia', admin: true, sharePoint: 'connected', saving: 'word' })).toEqual({ picked: 'word', off: { word: true, clavia: true } })
  })
})

describe('picksSave', () => {
  it('picking the mode already set saves nothing; an empty setting counts as Clavia', () => {
    expect(picksSave('clavia', '', 'connected')).toBe(false)
    expect(picksSave('word', 'word', 'connected')).toBe(false)
    expect(picksSave('clavia', 'word', 'ask-admin')).toBe(true)
  })
  it('Word saves only with SharePoint connected', () => {
    expect(picksSave('word', 'clavia', 'connected')).toBe(true)
    for (const sp of ['ask-admin', 'loading', 'failed'] as const) expect(picksSave('word', 'clavia', sp)).toBe(false)
  })
})

describe('failedWords (r.two-admins-and-a-failed-save)', () => {
  it('the server’s own refusal, else General’s words', () => {
    expect(failedWords(Object.assign(new Error('x'), { result: { success: false, message: 'Only a Legal Admin can change this.' } }))).toBe('Only a Legal Admin can change this.')
    expect(failedWords(new Error('Request failed with status code 500'))).toBe(NOT_SAVED)
    expect(failedWords(Object.assign(new Error('x'), { result: { success: false, message: ' ' } }))).toBe(NOT_SAVED)
  })
})
