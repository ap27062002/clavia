// The Word add-in's sign-in screen (LB-424), from the PM's "Clavia for Word · Sign in" design
// (prototype/handoff/word-signin/Login.dc.html, rebuilt in prototype/src/word-signin.js): the dark
// green header with the quill drawing itself, "Clavia — Legal work, drafted with care", and a white
// sheet with the form. Styles in word-signin.css, every class `wsi-`.
//
// Only the look is the design's. Signing in is the login page's own (routes/Login.tsx): the same
// identity providers and the same login calls, so a password, an OTP username or an SSO provider
// (which runs in an Office dialog) all still work. Nothing typed is kept.
//
// Once the platform answers, the sheet shows the design's "Welcome back" while the login page
// sends the pane on to the add-in (routes/Login.tsx, LB-484).

import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

import './word-signin.css'

/** One identity provider, as much of it as this screen reads. */
export interface WordSignInProvider {
  id?: string
  name?: string
  iconUrl?: string
  uiConfig?: { button?: { value?: unknown } }
}

const QUILL = (
  <svg width="72" height="72" viewBox="0 0 48 48" role="img" aria-label="Clavia">
    <path
      className="wsi-swoosh"
      pathLength={100}
      d="M6.8 46.1C13 44.2 18 47.6 25 45.8S37 44.2 43.5 45.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeOpacity="0.75"
    />
    <g className="wsi-quill">
      <path
        d="M13.2 34.15L12.64 32.44L13.23 29.91L14.05 27.76L15.01 25.78L16.08 23.91L17.23 22.15L18.46 20.46L19.75 18.86L21.1 17.33L22.5 15.87L25.42 13.16L26.93 11.91L28.47 10.74L30.01 9.64L31.57 8.62L33.12 7.68L34.67 6.82L36.19 6.07L37.67 5.45L39.09 4.98L40.37 4.79L41.9 5.2L42.95 5.96L43.67 6.9L43.66 7.98L43.05 9.73L42 11.58L40.67 13.48L38.56 16.09L37.39 17.4L35.49 19.4L33.45 21.4L31.25 23.42L28.89 25.45L26.35 27.49L23.57 29.56L20.4 31.66L17.83 33.11L16.2 33.87Z"
        fill="currentColor"
        fillOpacity="0.62"
      />
      <path
        d="M9.46 42.71L13.44 35.23L17.96 28.68L23.43 22.13L29.86 15.59L36.14 9.99L41.9 5.34L41.7 5.06L35.8 9.58L29.34 15.02L22.67 21.41L17.69 26.94L13.39 32.51L9.77 38.12L7.74 41.89Z"
        fill="currentColor"
      />
      <path d="M9.5 42.73L6.8 46.1L7.7 41.87Z" fill="currentColor" />
    </g>
  </svg>
)

const ALERT_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D2332B" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.5h.01" />
  </svg>
)

const EYE = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.6 8C3 5.2 5.3 3.6 8 3.6C10.7 3.6 13 5.2 14.4 8C13 10.8 10.7 12.4 8 12.4C5.3 12.4 3 10.8 1.6 8Z" />
    <circle cx="8" cy="8" r="2.1" />
  </svg>
)

const EYE_OFF = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.2 2.2L13.8 13.8" />
    <path d="M6.4 3.8C6.9 3.7 7.4 3.6 8 3.6C10.7 3.6 13 5.2 14.4 8C13.9 9 13.3 9.8 12.6 10.5M10.3 11.9C9.6 12.2 8.8 12.4 8 12.4C5.3 12.4 3 10.8 1.6 8C2.2 6.8 3 5.8 3.9 5.1" />
    <path d="M6.6 6.6C6.2 7 6 7.5 6 8C6 9.1 6.9 10 8 10C8.5 10 9 9.8 9.4 9.4" />
  </svg>
)

/** the pen writing its line while the sign-in is on its way */
const PEN = (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g className="wsi-pen">
      <path d="M10.9 2.2C11.4 1.7 12.2 1.7 12.7 2.2L13.3 2.8C13.8 3.3 13.8 4.1 13.3 4.6L6.2 11.7L3.4 12.5L4.2 9.7L10.9 2.2Z" />
      <path d="M9.8 3.4L12.1 5.7" />
    </g>
    <path className="wsi-penline" pathLength={10} d="M2.2 14.4C3.6 13.6 4.6 14.8 6 14.1C7.4 13.4 8.4 14.6 9.8 13.9" strokeWidth="1.2" />
  </svg>
)

const RING_TICK = (
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <circle
      className="wsi-ring"
      pathLength={100}
      cx="28"
      cy="28"
      r="25"
      fill="none"
      stroke="#1A8A3F"
      strokeWidth="2"
      strokeLinecap="round"
      transform="rotate(-90 28 28)"
    />
    <path
      className="wsi-tick"
      pathLength={100}
      d="M18 28.6L24.8 35.2L38.4 21.6"
      fill="none"
      stroke="#1A8A3F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** The design's words for a username and password that do not match. */
export const MISMATCH = 'That username and password don’t match. Check them and try again, or reset your password.'

/**
 * The words to show for a failed sign-in: the design's own for a refused username and password,
 * the platform's for anything else (a network failure is not a wrong password).
 */
export function signInErrorText(message: string | undefined, kind: 'password' | 'otp' | 'sso'): string | undefined {
  if (!message) return undefined
  if (kind === 'password' && /invalid|incorrect|credential|password|unauthori[sz]ed|not match|wrong/i.test(message)) return MISMATCH
  return message
}

/** "Welcome back, Sujal" from what was typed: the part before an @, up to the first . _ or -. */
export function firstNameOf(username: string): string {
  const name = (username.trim().split('@')[0] ?? '').split(/[._-]/)[0] ?? ''
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : ''
}

export default function WordSignIn({
  passwordProvider,
  otpProvider,
  ssoProviders,
  error,
  pending,
  signedIn,
  onPassword,
  onOtp,
  onSso,
  hostName = 'Word',
  onPopupSignIn,
  popupLabel = 'Sign in',
}: {
  passwordProvider?: WordSignInProvider
  otpProvider?: WordSignInProvider
  ssoProviders: WordSignInProvider[]
  /** the platform's answer to the last try, or a failed providers read */
  error?: string
  pending: boolean
  /** the platform said yes: show "Welcome back" while the pane opens */
  signedIn?: boolean
  onPassword: (username: string, password: string) => void
  onOtp: (username: string) => void
  onSso: (provider: WordSignInProvider) => void
  /** The editor the pane lives in, for the lead line: Word, or Google Docs (LB-1077). */
  hostName?: string
  /**
   * The Google Docs sidebar (LB-1077): every sign-in runs in a pop-up, where the login page and its
   * cookie work as on the web (dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token).
   * The form is then one Sign in button that opens the login page there; SSO buttons still call onSso.
   */
  onPopupSignIn?: () => void
  /** The pop-up button's words: 'Try again' after a sign-in that did not reach the sidebar. */
  popupLabel?: string
}) {
  const ids = useId()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [missing, setMissing] = useState<{ user: boolean; password: boolean } | null>(null)
  const [lastKind, setLastKind] = useState<'password' | 'otp' | 'sso'>('password')
  const userBox = useRef<HTMLInputElement>(null)

  // the form's provider: a password one first, else OTP (username only)
  const formKind: 'password' | 'otp' | null = passwordProvider ? 'password' : otpProvider ? 'otp' : null
  const byPopup = Boolean(onPopupSignIn)
  const asksPassword = formKind === 'password'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (pending || !formKind) return
    const noUser = !username.trim()
    const noPassword = asksPassword && !password
    if (noUser || noPassword) {
      setMissing({ user: noUser, password: noPassword })
      if (noUser) userBox.current?.focus()
      return
    }
    setMissing(null)
    setLastKind(formKind)
    if (asksPassword) onPassword(username.trim(), password)
    else onOtp(username.trim())
  }

  const shown = missing
    ? asksPassword
      ? 'Enter your username and password to sign in.'
      : 'Enter your username to sign in.'
    : signInErrorText(error, lastKind)

  const typed = username.trim()
  const first = firstNameOf(typed)

  return (
    <div className="wsi">
      <header className="wsi-head">
        <div className="wsi-float">{QUILL}</div>
        <div>
          <div className="wsi-word">Clavia</div>
          <div className="wsi-tag">Legal work, drafted with care</div>
        </div>
      </header>

      <main className="wsi-sheet">
        {signedIn ? (
          <div className="wsi-done" role="status">
            {RING_TICK}
            <h1 className="wsi-h1">{first ? `Welcome back, ${first}` : 'Welcome back'}</h1>
            {typed ? <p className="wsi-done-as">Signed in as {typed}</p> : null}
            <div className="wsi-track">
              <div className="wsi-bar" />
            </div>
            <p className="wsi-done-note">Opening your workspace…</p>
          </div>
        ) : (
          <form className="wsi-form" noValidate onSubmit={submit}>
            <h1 className="wsi-h1">Sign in</h1>
            <p className="wsi-lead">Use your work account to open Clavia in {hostName}.</p>

            {shown ? (
              <div className="wsi-alert" role="alert">
                {ALERT_ICON}
                <span>{shown}</span>
              </div>
            ) : null}

            {formKind && byPopup ? (
              <button
                className="wsi-continue"
                type="button"
                aria-busy={pending || undefined}
                disabled={pending}
                onClick={() => {
                  setLastKind('sso')
                  onPopupSignIn?.()
                }}
              >
                {pending ? (
                  <>
                    {PEN}
                    Signing in…
                  </>
                ) : (
                  popupLabel
                )}
              </button>
            ) : formKind ? (
              <>
                <div className="wsi-fields">
                  <div>
                    <label className="wsi-label" htmlFor={`${ids}-user`}>
                      {(passwordProvider?.uiConfig as { form?: { usernameLabel?: string } } | undefined)?.form?.usernameLabel ?? 'Username'}
                    </label>
                    <input
                      ref={userBox}
                      id={`${ids}-user`}
                      className={`wsi-input${missing?.user ? ' is-bad' : ''}`}
                      type="text"
                      autoComplete="username"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="Enter your username"
                      disabled={pending}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                  {asksPassword ? (
                    <div>
                      <label className="wsi-label" htmlFor={`${ids}-pw`}>
                        Password
                      </label>
                      <div className="wsi-pwwrap">
                        <input
                          id={`${ids}-pw`}
                          className={`wsi-input${missing?.password ? ' is-bad' : ''}`}
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          disabled={pending}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                          className="wsi-eye"
                          type="button"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          disabled={pending}
                          onClick={() => setShowPassword((on) => !on)}
                        >
                          {showPassword ? EYE_OFF : EYE}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>

                {asksPassword ? (
                  <div className="wsi-forgot-row">
                    <Link className="wsi-forgot" to="/forgot-password">
                      Forgot password?
                    </Link>
                  </div>
                ) : null}

                <button className="wsi-continue" type="submit" aria-busy={pending || undefined}>
                  {pending && lastKind !== 'sso' ? (
                    <>
                      {PEN}
                      Signing in…
                    </>
                  ) : (
                    'Continue'
                  )}
                </button>
              </>
            ) : null}

            {ssoProviders.length ? (
              <>
                {formKind ? (
                  <div className="wsi-or" aria-hidden="true">
                    <span>or</span>
                  </div>
                ) : null}
                <div className="wsi-sso">
                  {ssoProviders.map((provider) => (
                    <button
                      key={provider.id}
                      className="wsi-sso-btn"
                      type="button"
                      disabled={pending}
                      onClick={() => {
                        setMissing(null)
                        setLastKind('sso')
                        onSso(provider)
                      }}
                    >
                      {provider.iconUrl ? <img src={provider.iconUrl} alt="" width={16} height={16} /> : null}
                      {(provider.uiConfig?.button?.value as string | undefined) ?? provider.name}
                    </button>
                  ))}
                </div>
              </>
            ) : null}

            {!formKind && !ssoProviders.length && !shown ? (
              <div className="wsi-alert" role="alert">
                {ALERT_ICON}
                <span>No sign-in methods are configured for this application.</span>
              </div>
            ) : null}
          </form>
        )}
      </main>
    </div>
  )
}
