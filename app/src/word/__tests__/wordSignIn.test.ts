import { describe, expect, it } from 'vitest'

import { MISMATCH, firstNameOf, signInErrorText } from '../WordSignIn'

describe('the Word sign-in screen (LB-424)', () => {
  it('says the design’s words for a refused username and password', () => {
    expect(signInErrorText('Invalid credentials', 'password')).toBe(MISMATCH)
    expect(signInErrorText('Incorrect username or password', 'password')).toBe(MISMATCH)
  })

  it('keeps the platform’s words for anything that is not a wrong password', () => {
    expect(signInErrorText('Failed to fetch', 'password')).toBe('Failed to fetch')
    expect(signInErrorText('Invalid credentials', 'sso')).toBe('Invalid credentials')
    expect(signInErrorText(undefined, 'password')).toBeUndefined()
  })

  it('greets by the first part of what was typed', () => {
    expect(firstNameOf('sujal.aggarwal@unifyapps.com')).toBe('Sujal')
    expect(firstNameOf('hitansh')).toBe('Hitansh')
    expect(firstNameOf('  ')).toBe('')
  })
})
