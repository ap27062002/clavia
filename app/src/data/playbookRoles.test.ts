// Who may create a playbook and who may clone one: the server create gate's own test
// (obj-lb-playbook.c.may-create, obj-lb-playbook.create.r.only-the-legal-team-creates,
// obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy). The server (Playbook | Create,
// 6ae9156156566c7449e7fec5) checks the caller's app roles against the Legal role and the app's two
// Admin roles; it does not read the Legal team. The screen draws what the server allows.
// Whether an Admin sees more than anyone else waits on q.playbook-sharing-who-else-sees.
import { describe, expect, it } from 'vitest'

import { mayClonePlaybook, mayCreatePlaybook } from './playbookAccess'
import { LEGAL_ROLE_IDS, LEGAL_TEAM_ID, TEAM_ADMIN_ROLE_ID } from './members'

const ME = '116306'
const OTHER = '116363'
// the ids the server's create gate must hold: the app's own Legal and two Admin roles
// (the Admin role, the Teams by Roles Admin), never tenant-wide ones (F-2026-11-17-597393)
const SERVER_LEGAL_ROLE_IDS = ['6ae6e7c2bb03e47586493e1f', '6ae5d9479bb47a32e2e92165', '6ae6e7c19bb47a32e2e9219a']
const [LEGAL_ROLE, APP_ADMIN, TEAMS_BY_ROLES_ADMIN] = SERVER_LEGAL_ROLE_IDS

// the Legal role, off the Legal team
const ROLE_ONLY = { userId: ME, teamIds: [], roleIds: [LEGAL_ROLE] }
// on the Legal team, with no Legal or Admin role
const TEAM_ONLY = { userId: ME, teamIds: [LEGAL_TEAM_ID], roleIds: ['some-other-role'] }
const APP_ADMIN_USER = { userId: ME, teamIds: [], roleIds: [APP_ADMIN] }
const OTHER_ADMIN = { userId: ME, teamIds: [], roleIds: [TEAMS_BY_ROLES_ADMIN] }
const NEITHER = { userId: ME, teamIds: ['some-other-team'], roleIds: ['some-other-role'] }
const BOTH = { userId: ME, teamIds: [LEGAL_TEAM_ID], roleIds: [LEGAL_ROLE] }

describe("the app's Legal test is the server's", () => {
  it('holds exactly the role ids the server create gate checks', () => {
    expect([...LEGAL_ROLE_IDS].sort()).toEqual([...SERVER_LEGAL_ROLE_IDS].sort())
    expect(TEAMS_BY_ROLES_ADMIN).toBe(TEAM_ADMIN_ROLE_ID)
  })
})

describe('who may create a playbook', () => {
  it('someone holding the Legal role, on the Legal team or not', () => {
    expect(mayCreatePlaybook(ROLE_ONLY)).toBe(true)
    expect(mayCreatePlaybook(BOTH)).toBe(true)
  })
  it("someone holding either of the app's Admin roles, as the server allows", () => {
    expect(mayCreatePlaybook(APP_ADMIN_USER)).toBe(true)
    expect(mayCreatePlaybook(OTHER_ADMIN)).toBe(true)
  })
  it('not someone on the Legal team with no Legal or Admin role: the server refuses them', () => {
    expect(mayCreatePlaybook(TEAM_ONLY)).toBe(false)
  })
  it('not someone with neither, nor someone whose roles are not read yet', () => {
    expect(mayCreatePlaybook(NEITHER)).toBe(false)
    expect(mayCreatePlaybook({ userId: ME })).toBe(false)
  })
})

describe('Clone is offered only to someone who may create, and only where it can run', () => {
  const published = { ownerUserId: OTHER, published_version: 2 }
  const neverPublished = { ownerUserId: OTHER, published_version: undefined }
  it('to the Legal role or an app Admin on a playbook with a published version', () => {
    expect(mayClonePlaybook(published, ROLE_ONLY)).toBe(true)
    expect(mayClonePlaybook(published, APP_ADMIN_USER)).toBe(true)
  })
  it('never to Legal team membership alone, nor to someone with neither', () => {
    expect(mayClonePlaybook(published, TEAM_ONLY)).toBe(false)
    expect(mayClonePlaybook(published, NEITHER)).toBe(false)
  })
  it("not on someone else's playbook never published, whose copy would be refused", () => {
    expect(mayClonePlaybook(neverPublished, ROLE_ONLY)).toBe(false)
    expect(mayClonePlaybook(neverPublished, APP_ADMIN_USER)).toBe(false)
  })
  it('the owner who may create, published or not', () => {
    expect(mayClonePlaybook({ ownerUserId: ME, published_version: undefined }, ROLE_ONLY)).toBe(true)
  })
})
