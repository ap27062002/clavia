// LB-765 (obj-lb-playbook.r.every-write-checks-the-editor,
// obj-lb-playbook.r.the-browser-writes-the-row-itself): the Publish dialog, the Share dialog
// and the chat's import used to write `audience`, `shared_with`, `unique_name` and
// `source_eb_playbook_id` straight onto OBJ_lb_playbook from the browser. They now go
// through `LB | playbook.edit`'s `set_audience`, `set_link_name` and `set_source_eb` ops —
// these tests cover the one thing the browser still builds by hand: the op's input, every
// value in the shape `EditPlaybookInput` declares (a JSON string for `shared_with`, never a
// bare array), and that a refusal from the automation surfaces as a thrown error with the
// automation's own words, the way every other `LB | playbook.edit` op already does.

import { describe, expect, it } from 'vitest'
import { setAudienceInput, setLinkNameInput, setSourceEbInput } from './playbookActions'
import { unwrap } from './callable'

describe('setAudienceInput', () => {
  it('sends a restricted audience with its people as a JSON list, never a bare array', () => {
    expect(setAudienceInput('playbook-1', 'restricted', ['u1', 'u2'])).toEqual({
      playbook_key: 'playbook-1',
      op: 'set_audience',
      audience: 'restricted',
      shared_with: '["u1","u2"]',
    })
  })

  it('sends an empty list for shared_with on workspace, whatever people were passed', () => {
    expect(setAudienceInput('playbook-1', 'workspace', ['u1'])).toEqual({
      playbook_key: 'playbook-1',
      op: 'set_audience',
      audience: 'workspace',
      shared_with: '[]',
    })
  })

  it('sends shared_with as "[]" for a restricted audience with nobody picked', () => {
    expect(setAudienceInput('playbook-1', 'restricted', [])).toMatchObject({ shared_with: '[]' })
  })
})

describe('setLinkNameInput', () => {
  it('sends the playbook key, the op and the link name, nothing else', () => {
    expect(setLinkNameInput('playbook-1', 'vendor-msa')).toEqual({
      playbook_key: 'playbook-1',
      op: 'set_link_name',
      link_name: 'vendor-msa',
    })
  })
})

describe('setSourceEbInput', () => {
  it('sends the playbook key, the op and the agent entity id', () => {
    expect(setSourceEbInput('playbook-1', 'e_agent123')).toEqual({
      playbook_key: 'playbook-1',
      op: 'set_source_eb',
      source_eb_playbook_id: 'e_agent123',
    })
  })
})

// The three ops share `LB | playbook.edit`'s outcome shape with every other op (rename,
// set_description, …): `unwrap` throws the automation's own sentence on a refusal, and
// nothing about these three new ops changes that contract.
describe('a refusal of one of the three new ops is thrown with its own words', () => {
  it('set_audience: an archived playbook', () => {
    expect(() => unwrap({ response: { success: false, message: 'This playbook is archived.' } }, 'fallback')).toThrowError(
      'This playbook is archived.',
    )
  })

  it('set_link_name: a name another live playbook already holds', () => {
    expect(() =>
      unwrap({ response: { success: false, message: 'This link name is already taken.' } }, 'fallback'),
    ).toThrowError('This link name is already taken.')
  })

  it('set_link_name: a blank name', () => {
    expect(() => unwrap({ response: { success: false, message: 'Enter a name for the link.' } }, 'fallback')).toThrowError(
      'Enter a name for the link.',
    )
  })

  it('falls back to the given sentence when a refusal carries no message of its own', () => {
    expect(() => unwrap({ response: { success: false } }, 'This change could not be saved.')).toThrowError(
      'This change could not be saved.',
    )
  })
})
