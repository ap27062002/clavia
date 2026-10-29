// Who the signed-in person is.
//
// This is guarded because getting it wrong is SILENT and does not look like a bug. The
// reader this replaced was `members.find((m) => m.is_current_user === true)` — a per-viewer
// question answered by a per-row fact, so one row answered it for everybody. On the tenant
// that row is `roger-bennett`, so "Assigned to Me" showed Roger's work and "Following"
// showed what Roger follows, to whoever was signed in. Both views rendered perfectly.
//
// The resolution must also stay identical to the one LB-84's authority gate performs in the
// automations. If the screens and the gate disagreed about who you are, the gate would judge
// one person while the screens attributed to another — which is worse than either being
// wrong alone.

import { describe, expect, it } from 'vitest'
import { resolveSignedInMember } from '@/data/signedInUser'

const roger = { member_key: 'roger-bennett', email: 'roger.bennett@lumen.io' }
const vinay = { member_key: 'vinay-khatri', platform_user_id: '106758', email: 'vinay.khatri@unifyapps.com' }
const sujal = { member_key: 'sujal-aggarwal', platform_user_id: '109625', email: 'sujal.aggarwal@unifyapps.com' }
const TEAM = [roger, vinay, sujal]

describe('resolveSignedInMember', () => {
  it('matches on the platform user id', () => {
    expect(resolveSignedInMember(TEAM, '106758', undefined)?.member_key).toBe('vinay-khatri')
    expect(resolveSignedInMember(TEAM, '109625', undefined)?.member_key).toBe('sujal-aggarwal')
  })

  it('falls back to the email when the id matches nobody', () => {
    expect(resolveSignedInMember(TEAM, '999999', 'roger.bennett@lumen.io')?.member_key).toBe(
      'roger-bennett',
    )
  })

  it('matches an email whatever its case or padding', () => {
    expect(resolveSignedInMember(TEAM, undefined, '  Roger.Bennett@LUMEN.io ')?.member_key).toBe(
      'roger-bennett',
    )
  })

  // The id is the positive statement about who someone is; the email is only for rows that
  // have no id yet. A row claiming the id wins even when another row claims the address.
  it('prefers the id over the email when the two point at different rows', () => {
    const team = [{ member_key: 'by-email', email: 'a@b.com' }, { member_key: 'by-id', platform_user_id: '7', email: 'other@b.com' }]
    expect(resolveSignedInMember(team, '7', 'a@b.com')?.member_key).toBe('by-id')
  })

  // THE HEADLINE. Nobody is resolved by default. The old reader's failure was returning a
  // row for a session that owned none, so this is the case that must never regress.
  it('resolves nobody for a session that no row claims', () => {
    expect(resolveSignedInMember(TEAM, '106758-not', 'nobody@unifyapps.com')).toBeUndefined()
    expect(resolveSignedInMember(TEAM, undefined, undefined)).toBeUndefined()
    expect(resolveSignedInMember([], '106758', 'vinay.khatri@unifyapps.com')).toBeUndefined()
  })

  it('never resolves anyone from is_current_user', () => {
    // The flag is still on the tenant's `roger-bennett` row. It must not be consulted.
    const flagged = [{ member_key: 'roger-bennett', email: 'roger.bennett@lumen.io', is_current_user: true }]
    expect(resolveSignedInMember(flagged, '106758', 'vinay.khatri@unifyapps.com')).toBeUndefined()
  })

  // A row left with `platform_user_id: "0"` would otherwise match every session the platform
  // reports as nobody, and hand it that member's rights. `resolve_actor` rejected exactly
  // these three values and so does this.
  it('treats "", "0" and "-1" as nobody, on either side of the match', () => {
    const zeroed = [{ member_key: 'zeroed', platform_user_id: '0', email: 'z@b.com' }]
    for (const nobody of ['', '0', '-1']) {
      expect(resolveSignedInMember(zeroed, nobody, undefined)).toBeUndefined()
    }
    // and a real id must not match the zeroed row either
    expect(resolveSignedInMember(zeroed, '106758', undefined)).toBeUndefined()
  })

  it('does not match a row whose email is absent against a session with no email', () => {
    const noMail = [{ member_key: 'no-mail', platform_user_id: '42' }]
    expect(resolveSignedInMember(noMail, '999', undefined)).toBeUndefined()
    expect(resolveSignedInMember(noMail, '999', '')).toBeUndefined()
  })
})
