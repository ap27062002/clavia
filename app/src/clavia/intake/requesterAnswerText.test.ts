// LB-320. The requester view's answer box said two things that are not true. Add Note writes the
// answer on the request and tells nobody (legal-activity.legal-intake-add-note.r.nothing-leaves-the-app),
// yet the toast said "Sent to <first name>", and the box promised that a reply on the channel the
// ask came in on "lands here too", when nothing reads or watches that channel. No component is
// rendered under vitest here (node environment), so these tests read the screen's source itself.
//
// Book: legal-activity.legal-intake-add-note.t.sent-to-the-assignee,
//       legal-activity.legal-intake-add-note.t.or-reply-to-the-channel

import { readFileSync } from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'

const source = readFileSync(path.resolve(__dirname, 'RequesterPortal.tsx'), 'utf8')
if (!source.includes('export')) throw new Error('RequesterPortal.tsx did not load')

describe('requester answer box says only what is true', () => {
  it('after an answer, says it is saved on the request and names no person', () => {
    expect(source).toContain("toast.success('Your answer is saved on the request.')")
    expect(source).not.toMatch(/toast\.success\(`Sent to /)
  })

  it('does not promise that a reply on the first channel lands on the request', () => {
    expect(source).not.toContain('lands here too')
    expect(source).not.toMatch(/Or reply to the /)
  })
})
