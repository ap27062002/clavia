import { describe, expect, it } from 'vitest'

import { resolveReturnTo } from '@/routes/returnTo'

const origin = 'https://app.example.com'
const at = (returnTo?: string, base = '/') =>
  resolveReturnTo(returnTo === undefined ? '' : `?${new URLSearchParams({ returnTo })}`, origin, base)

describe('where the login page sends a person once signed in', () => {
  it('goes back to the page they came from, path, query and hash kept', () => {
    expect(at('/word')).toBe('/word')
    expect(at('/word/playbook?x=1#top')).toBe('/word/playbook?x=1#top')
    expect(at('/word/signed-in')).toBe('/word/signed-in')
  })

  it('makes a same-origin absolute url relative', () => {
    expect(at('https://app.example.com/word?x=1')).toBe('/word?x=1')
  })

  it('goes to the app root with no returnTo, another origin, or an unparseable one', () => {
    expect(at()).toBe('/')
    expect(at('https://evil.example.com/word')).toBe('/')
    expect(at('//evil.example.com/word')).toBe('/')
    expect(at('http://[bad')).toBe('/')
  })

  it('never sends a signed-in person back to a sign-in page', () => {
    expect(at('/login')).toBe('/')
    expect(at('/login?returnTo=%2Fword')).toBe('/')
    expect(at('/forgot-password')).toBe('/')
    expect(at('/update-password')).toBe('/')
    expect(at('/auth/')).toBe('/')
    expect(at('/auth/sso/callback')).toBe('/')
    // a page whose name only starts the same is not a sign-in page
    expect(at('/loginhelp')).toBe('/loginhelp')
  })

  it('reads the sign-in pages under a path-hosted base', () => {
    expect(at('/c/app1/login', '/c/app1/')).toBe('/c/app1/')
    expect(at('/c/app1/word', '/c/app1/')).toBe('/c/app1/word')
  })
})
