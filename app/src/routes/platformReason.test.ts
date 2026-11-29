// LB-868: a refused sign-in showed the SDK's whole error message, "[UAFetchError] <reason> <url> : []".
// The alert shows the platform's reason alone.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { platformReason } from './platformReason'

const wrapped =
  '[UAFetchError] Invalid username or password https://app-7d0745e1e831-qa.tensor-qa.unifyapps.com/auth/workflow/execute/node?name=emailAndPassLoginRequest&requestId=req_c1OWr : []'

describe('platformReason', () => {
  it('reads the reason from the payload', () => {
    expect(platformReason({ message: wrapped, payload: { errorMessage: 'Invalid username or password' } })).toBe(
      'Invalid username or password',
    )
  })

  it('takes the payload message when there is no errorMessage', () => {
    expect(platformReason({ message: wrapped, payload: { message: 'Password expired' } })).toBe('Password expired')
  })

  it('cuts the reason out of the wrapped message when there is no payload', () => {
    expect(platformReason(new Error(wrapped))).toBe('Invalid username or password')
    expect(platformReason(new Error(wrapped.replace(': []', ': [ERR_42]')))).toBe('Invalid username or password')
  })

  it('keeps a plain message as it is', () => {
    expect(platformReason(new Error('The sign-in window was closed.'))).toBe('The sign-in window was closed.')
  })

  it('falls back when the platform gave no reason', () => {
    expect(platformReason({ message: '[UAFetchError]  https://x.test/a : []' }, 'Couldn’t update password')).toBe(
      'Couldn’t update password',
    )
    expect(platformReason({}, 'Couldn’t send reset link')).toBe('Couldn’t send reset link')
  })

  // LB-1250: with a 500 and an empty body the SDK fills the reason with its own 'Failed to fetch',
  // and a call that never reached the platform fails with the browser's own words. Neither is the
  // platform's reason, so the caller's fallback is shown instead.
  it('falls back on the SDK’s own filler and a bare fetch failure', () => {
    const url =
      'https://app-7d0745e1e831-qa.tensor-qa.unifyapps.com/auth/workflow/execute/node?name=emailAndPassLoginRequest'
    // The SDK writes "[UAFetchError] <reason>[ <requestId>] <url> : [<errorId>]".
    const filler = `[UAFetchError] Failed to fetch ${url} : []`
    expect(platformReason({ message: filler }, 'Couldn’t send reset link')).toBe('Couldn’t send reset link')
    expect(platformReason({ message: `[UAFetchError] Failed to fetch req_c1OWr ${url} : []` }, 'fallback')).toBe(
      'fallback',
    )
    expect(platformReason(new TypeError('Failed to fetch'), 'Couldn’t send reset link')).toBe('Couldn’t send reset link')
    expect(platformReason(new Error('NetworkError when attempting to fetch resource.'), 'fallback')).toBe('fallback')
    expect(platformReason(new Error('Load failed'), 'fallback')).toBe('fallback')
  })

  it('shows a real reason that only opens with those words', () => {
    expect(platformReason(new Error('Failed to fetch the document from the vault'))).toBe(
      'Failed to fetch the document from the vault',
    )
  })

  it('says nothing when there is no error', () => {
    expect(platformReason(null, 'fallback')).toBeUndefined()
  })
})

// The SDK's own names this reads (other-package-names in platformReason.ts). If an SDK update
// renames them, this fails instead of the sign-in alert going back to the raw message.
describe('the installed SDK still builds its error this way', () => {
  it('names [UAFetchError], payload and errorMessage', () => {
    const dist = join(process.cwd(), 'node_modules/@unifyapps/app-builder-sdk/dist')
    const built = readdirSync(dist)
      .filter((name) => name.endsWith('.js'))
      .map((name) => readFileSync(join(dist, name), 'utf8'))
      .find((code) => code.includes('[UAFetchError]'))
    expect(built).toBeDefined()
    expect(built).toContain('message: `[UAFetchError] ${')
    expect(built).toMatch(/payload: typeof \w+ == "object" \? \w+ : \{ message: \w+ \}/)
    expect(built).toContain('errorMessage')
  })
})
