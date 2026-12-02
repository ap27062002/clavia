// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { findSentMessage } from './sentMessage'

describe('findSentMessage', () => {
  it('finds the last user message holding the words, copilot or ours', () => {
    document.body.innerHTML = `
      <div data-message-type="user"><div data-message-id="1">Review the Acme renewal for risky clauses</div></div>
      <div data-message-type="brand">Sure</div>
      <div class="msg msg-user">Review   the Acme renewal
        for risky clauses please</div>`
    const el = findSentMessage(document, 'Review the Acme renewal for risky clauses')
    expect(el?.className).toBe('msg msg-user')
  })
  it('sits under the outer row, never a nested bubble', () => {
    document.body.innerHTML = `<div data-message-type="user" id="row"><div class="msg-user">Check the indemnity cap in the MSA now</div></div>`
    expect(findSentMessage(document, 'Check the indemnity cap in the MSA now')?.id).toBe('row')
  })
  it('is null when nothing matches yet', () => {
    document.body.innerHTML = `<div data-message-type="user">something else</div>`
    expect(findSentMessage(document, 'Check the indemnity cap in the MSA now')).toBeNull()
    expect(findSentMessage(document, '   ')).toBeNull()
  })
})
