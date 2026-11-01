import { readFileSync, readdirSync } from 'fs'
import { resolve } from 'path'
import { describe, expect, it } from 'vitest'
import { ADMIN_ROLE_IDS, canEmail } from '@/data/members'
import { adaptActivity, documentVersionsOf } from '@/data/intakeRecords'

describe('canEmail (legal-email.create.r.who-may)', () => {
  it('lets the assignee email from the request', () => {
    expect(canEmail({ userId: '116396', roleIds: ['6ad80beb1459405421d1ee80'] }, '116396')).toBe(true)
  })
  it('lets a legal admin (the Admin app role) email from any request', () => {
    expect(canEmail({ userId: '51870', roleIds: ['66f6619ee1b7374cd11869e1'] }, '116396')).toBe(true)
    expect(canEmail({ userId: '51870', roleIds: ['69d62dc61f85b1915f7de6fd'] }, undefined)).toBe(true)
  })
  it('refuses a lawyer not assigned, and anyone else', () => {
    expect(canEmail({ userId: '7', roleIds: ['6ae6e7c2bb03e47586493e1f'] }, '116396')).toBe(false)
    expect(canEmail({ userId: '7', roleIds: [] }, undefined)).toBe(false)
    expect(canEmail({}, undefined)).toBe(false)
  })
})

describe('email lines on the thread', () => {
  it('carries a reply line ids, its files and the External tag', () => {
    const a = adaptActivity({
      id: 'a1',
      ev: 'email',
      via: 'outlook',
      what: 'replied: Looks fine',
      who: { name: 'Marcus Hale', email: 'm@x.com', external: true },
      ref: { emailId: 'e1', messageId: 'm1', hasAttachments: true, docIds: ['d1', 'd2'] },
    })
    expect(a.kind).toBe('email')
    expect(a.who_external).toBe(true)
    expect(a.email).toEqual({ email_id: 'e1', message_id: 'm1', has_attachments: true, doc_ids: ['d1', 'd2'] })
  })
  it('leaves a line with no email alone', () => {
    const a = adaptActivity({ id: 'a2', ev: 'note', what: 'hi' })
    expect(a.email).toBeUndefined()
    expect(a.who_external).toBeUndefined()
  })
})

describe('approved versions', () => {
  it('reads approval.state', () => {
    const vs = documentVersionsOf([
      { id: 'd1', document_key: 'd1', versions: [{ n: 1 }, { n: 2, approval: { state: 'approved' } }] },
    ])
    expect(vs.map((v) => v.approved)).toEqual([false, true])
  })
})

describe('the Admin role ids the app draws the Outlook icon for', () => {
  it('are exactly the ones Legal Email | Create checks (its newest export in backend/)', () => {
    const dir = resolve(__dirname, '../../../backend/entities/WORKFLOW_DEFINITION')
    const newest = readdirSync(dir)
      .filter((f) => f.startsWith('6ae729e16db84f2d754854ee_'))
      .sort((a, b) => Number(a.split('_')[1]!.split('.')[0]) - Number(b.split('_')[1]!.split('.')[0]))
      .at(-1)!
    const code = readFileSync(resolve(dir, newest), 'utf8')
    const server = /Set ADMIN_ROLES = \[([^\]]*)\]/.exec(code)?.[1]?.match(/[0-9a-f]{24}/g) ?? []
    expect([...server].sort()).toEqual([...ADMIN_ROLE_IDS].sort())
  })
})
