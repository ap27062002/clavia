// @vitest-environment happy-dom
// LB-1251. The book's new row screen.forgot-password.resend: "no action: asks the platform to send
// the reset mail again, to the same username the card was reached with, which no action page of this
// book describes. It is off while that call runs, and keeps its words". The row was owed because the
// Check your email card drew this control with no row (bug.resend-email-control-has-no-book-row).
// These tests read the card the way the rows do: the words on it, the control drawn inside the
// Haven't received the email? line, what each press asks the platform for, and what shows when the
// platform refuses (screen.forgot-password.send, screen.forgot-password.username).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const send = vi.hoisted(() => ({
  mutate: vi.fn<(vars: { username: string }, opts?: { onSuccess?: () => void }) => void>(),
  reset: vi.fn(),
  isPending: false,
  isError: false,
  error: undefined as unknown,
}))

vi.mock('@unifyapps/app-builder-sdk/hooks/auth', () => ({ useSendForgotPasswordEmail: () => send }))

const { default: ForgotPassword } = await import('../ForgotPassword')

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  send.mutate.mockReset()
  send.reset.mockReset()
  send.isPending = false
  send.isError = false
  send.error = undefined
  // a successful send turns the card to Check your email, as the SDK's onSuccess does
  send.mutate.mockImplementation((_vars, opts) => opts?.onSuccess?.())
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const draw = () => act(() => root.render(createElement(MemoryRouter, null, createElement(ForgotPassword))))
const box = () => host.querySelector('input') as HTMLInputElement
const type = (value: string) => {
  const input = box()
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
  act(() => {
    setter?.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const submit = () => {
  const form = host.querySelector('form') as HTMLFormElement
  act(() => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
}
const resendButton = () => host.querySelector('.lg-resend button') as HTMLButtonElement
/** The card the way a person reaches it: the entry card, a username, Send Reset Link. */
const reachSentCard = (username = 'ana.l') => {
  draw()
  type(username)
  submit()
}

describe('the Check your email card and its Resend email control (LB-1251)', () => {
  it('reads Check your email, with the Resend email control inside the Haven’t received the email? line', () => {
    reachSentCard()

    expect(host.querySelector('.lg-title')?.textContent).toBe('Check your email')
    expect(host.querySelector('.lg-tagline')?.textContent).toBe('We’ve sent reset instructions to your email.')
    const line = host.querySelector('.lg-resend')!
    expect(line.textContent).toContain('Haven’t received the email?')
    expect(resendButton().textContent).toBe('Resend email')
    // the control sits in that very line, not beside the card's other furniture
    expect(line.contains(resendButton())).toBe(true)
    expect(host.querySelector('.lg-spam')?.textContent).toBe(
      'If you don’t see the email in your inbox, please check your spam or junk folder.',
    )
  })

  it('asks the platform to send the reset mail again, for the username the card was reached with', () => {
    reachSentCard('ana.l')
    expect(send.mutate).toHaveBeenCalledTimes(1)
    expect(send.mutate.mock.calls[0][0]).toEqual({ username: 'ana.l' })

    act(() => resendButton().click())

    expect(send.mutate).toHaveBeenCalledTimes(2)
    expect(send.mutate.mock.calls[1][0]).toEqual({ username: 'ana.l' })
  })

  it('is off while that call runs, and keeps its words', () => {
    reachSentCard()
    expect(resendButton().disabled).toBe(false)

    send.isPending = true
    draw()

    expect(resendButton().disabled).toBe(true)
    expect(resendButton().textContent).toBe('Resend email')
  })

  it('sends the username and turns the card to Check your email (screen.forgot-password.send)', () => {
    draw()
    type('ana.l')
    expect(host.querySelector('.lg-title')?.textContent).toBe('Forgot your password')

    submit()

    expect(send.mutate.mock.calls[0][0]).toEqual({ username: 'ana.l' })
    expect(host.querySelector('.lg-title')?.textContent).toBe('Check your email')
  })

  it('shows the platform’s own reason above the box, and its own words when the platform gives none', () => {
    send.isError = true
    send.error = {
      message: '[UAFetchError] Invalid username or password https://qa.test/auth : [ERR_1]',
      payload: { errorMessage: 'Invalid username or password' },
    }
    draw()

    expect(host.querySelector('[role="alert"]')?.textContent).toBe('Invalid username or password')

    send.error = { message: '[UAFetchError]  https://qa.test/auth : []' }
    draw()

    expect(host.querySelector('[role="alert"]')?.textContent).toBe('Couldn’t send reset link')
  })

  it('sends nothing from an empty box, and the browser asks for the username (screen.forgot-password.username)', () => {
    draw()
    expect(box().required).toBe(true)

    submit()

    expect(send.mutate).not.toHaveBeenCalled()
    expect(host.querySelector('.lg-title')?.textContent).toBe('Forgot your password')
  })
})

// The change of this ticket is the book row itself, so the row must be there with the words the
// control shows: the row was owed and the card is unchanged (chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row).
const SCREENS = readFileSync(join(process.cwd(), '../prd/screens/part-1-chat.md'), 'utf8')
const rowOf = (id: string) => SCREENS.split('\n').find((line) => line.startsWith(`| ${id} |`)) ?? ''

describe('the book names the control (LB-1251)', () => {
  it('has a row of its own for screen.forgot-password.resend, with the control’s words', () => {
    const row = rowOf('screen.forgot-password.resend')
    expect(row).toContain('Resend email')
    expect(row).toContain('asks the platform to send the reset mail again')
    expect(row).toContain('to the same username the card was reached with')
  })

  it('screen.forgot-password.send points at the control rather than calling that line plain words', () => {
    const row = rowOf('screen.forgot-password.send')
    expect(row).toContain('followed by the screen.forgot-password.resend control')
    expect(row).not.toContain('Haven’t received the email? and and')
  })
})
